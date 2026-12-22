import dbConnect from "@/lib/mongodb";
import { Event, IEvent } from "@/database";
import { NextResponse } from "next/server";

/**
 * GET /api/events/[slug]
 * Retrieves a single event by its URL-friendly slug.
 *
 * @param req - Next.js request object
 * @param params - Dynamic route params containing the slug
 * @returns JSON response with the event or an error message
 */
export async function GET(
  _req: unknown,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    // Await params (Next.js 15+ sends params as a promise)
    const { slug } = await params;

    // Validate slug is present and non-empty
    if (!slug || typeof slug !== "string" || slug.trim() === "") {
      return NextResponse.json(
        { message: "Slug is required and must be a non-empty string" },
        { status: 400 },
      );
    }

    // Connect to MongoDB (cached connection in development)
    await dbConnect();

    // Query by slug; lean() returns a plain JS object for better performance
    const event = await Event.findOne({ slug: slug.trim() }).lean<IEvent>();

    // Return 404 if no matching event exists
    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    // Return the event with a 200 status
    return NextResponse.json(
      { message: "Event retrieved successfully", event },
      { status: 200 },
    );
  } catch (error) {
    // Log for server-side debugging, return generic message to client
    console.error("GET /api/events/[slug] error:", error);
    return NextResponse.json(
      {
        message: "Failed to fetch event",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
