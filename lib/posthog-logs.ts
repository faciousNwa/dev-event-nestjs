import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from "@opentelemetry/sdk-logs";

// Server-only. Dedicated logger for PostHog Logs: only lines emitted through
// this logger leave the app. Existing console/app logging is not exported.
const SERVICE_NAME = "dev-event-nestjs";

let loggerProvider: LoggerProvider | undefined;
let logger: Logger | undefined;

function init(): Logger | undefined {
  if (logger) return logger;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

  const missing = [
    !token && "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN",
    !host && "NEXT_PUBLIC_POSTHOG_HOST",
  ].filter(Boolean) as string[];

  if (missing.length > 0) {
    if (process.env.NODE_ENV !== "production") {
      for (const name of missing) {
        console.warn(
          `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
        );
      }
    }
    return undefined;
  }

  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": SERVICE_NAME }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host!.replace(/\/+$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  });

  // Take the logger from the provider we built, not the global logs API.
  logger = loggerProvider.getLogger(SERVICE_NAME);

  // Flush at shutdown only; never block startup on delivery.
  process.once("SIGTERM", () => {
    loggerProvider?.shutdown().catch(() => {});
  });

  return logger;
}

export function logInfo(
  body: string,
  attributes?: Record<string, string | number | boolean>,
) {
  try {
    init()?.emit({
      body,
      severityNumber: SeverityNumber.INFO,
      severityText: "INFO",
      attributes,
    });
  } catch {
    // Logging must never affect the app.
  }
}

export function logError(
  body: string,
  attributes?: Record<string, string | number | boolean>,
) {
  try {
    init()?.emit({
      body,
      severityNumber: SeverityNumber.ERROR,
      severityText: "ERROR",
      attributes,
    });
  } catch {
    // Logging must never affect the app.
  }
}
