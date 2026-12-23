"use server";

import dbConnect from "../mongodb";
import { Booking } from "@/database/booking.model";

export const createBooking = async ({
  eventId,
  slug,
  email,
}: {
  eventId: string;
  slug: string;
  email: string;
}) => {
  try {
    await dbConnect();
    const booking = await Booking.create({ eventId, slug, email });

    // Convert Mongoose document to a plain JavaScript object so it can be
    // safely passed from Server Components to Client Components.
    // ObjectIds and Dates must be converted to strings/primitives.
    const plainBooking = {
      _id: booking._id.toString(),
      eventId: booking.eventId.toString(),
      slug: booking.slug,
      email: booking.email,
      createdAt: booking.createdAt.toISOString(),
      updatedAt: booking.updatedAt.toISOString(),
    };

    return { success: true, booking: plainBooking };
  } catch (e) {
    console.error("create booking failed", e);
    return { success: false, error: e instanceof Error ? e.message : String(e) };
  }
};

export default createBooking;
