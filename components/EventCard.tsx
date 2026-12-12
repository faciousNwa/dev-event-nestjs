"use client";

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
  return (
    <Link
      href={`/events/${slug}`}
      id="event-card"
      onClick={() =>
        posthog.capture("event_card_clicked", {
          event_slug: slug,
          event_title: title,
          event_location: location,
          event_date: date,
        })
      }
    >
      <img
        src={image}
        alt={title}
        width={410}
        height={320}
        className="poster"
      />
      <div className="flex flex-row gap-2">
        <img src="/icons/pin.svg" alt="location" width={14} height={14}></img>
        <p>{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">
        <img src="/icons/calendar.svg" alt="date" width={14} height={14}></img>
        <p>{date}</p>
      </div>
      <div>
        <img src="/icons/clock.svg" alt="time" width={14} height={14}></img>
        <p>{time}</p>
      </div>
    </Link>
  );
};

export default EventCard;
