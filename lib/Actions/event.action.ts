"use server";

import { Event, IEvent } from "@/database/event.model";
import dbConnect from "../mongodb";

export type SimilarEvent = Pick<
  IEvent,
  "title" | "image" | "slug" | "location" | "date" | "time"
>;

export const getSimilarEventsBySlug = async (
  slug: string,
): Promise<SimilarEvent[]> => {
  try {
    await dbConnect();

    const event = await Event.findOne({ slug }).lean<IEvent>();
    if (!event || !Array.isArray(event.tags) || event.tags.length === 0) {
      return [];
    }

    const similarEvents = await Event.find({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    })
      .select("title image slug location date time -_id")
      .lean<SimilarEvent[]>();

    return similarEvents.map(({ title, image, slug, location, date, time }) => ({
      title,
      image,
      slug,
      location,
      date,
      time,
    }));
  } catch {
    return [];
  }
};
