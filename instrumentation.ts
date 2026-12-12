export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logInfo } = await import("./lib/posthog-logs");
    // Not awaited on delivery: the batch processor sends in the background.
    logInfo("next_server_started", {
      node_env: process.env.NODE_ENV ?? "unknown",
    });
  }
}

export async function onRequestError(
  err: unknown,
  request: { path: string; method: string },
  context: { routePath: string; routeType: string },
) {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { logError } = await import("./lib/posthog-logs");
  const error = err as { digest?: string; name?: string } | undefined;
  logError("next_request_error", {
    // Path without query string; no bodies, headers or user data.
    path: request.path.split("?")[0],
    method: request.method,
    route_path: context.routePath,
    route_type: context.routeType,
    error_name: error?.name ?? "Error",
    error_digest: error?.digest ?? "",
  });
}
