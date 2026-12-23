import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";
import { getSimilarEventsBySlug, SimilarEvent } from "@/lib/Actions/event.action";
import EventCard from "@/components/EventCard";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex-row-gap-2 items-center">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-2.5 flex-wrap">
    {tags.map((tag) => (
      <div className="bg-blue-950 pill" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const parseStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value) || value.length === 0) return [];
  if (typeof value[0] === "string" && value[0].trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(value[0]);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string => typeof item === "string",
        );
      }
    } catch {
      // Fall back to treating value as a plain string array
    }
  }
  return value.filter((item): item is string => typeof item === "string");
};

const EventDetailsSkeleton = () => (
  <section id="event" aria-busy="true">
    <div className="header">
      <h1>Event Description</h1>
      <p className="text-light-200">Loading event details...</p>
    </div>
  </section>
);

const EventDetailsContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const request = await fetch(`${BASE_URL}/api/events/${slug}`);
  if (!request.ok) return notFound();

  const data = await request.json();
  if (!data?.event?.description) return notFound();

  const {
    description,
    image,
    date,
    overview,
    time,
    location,
    mode,
    agenda,
    audience,
    tags,
    organizer,
    _id,
  } = data.event;

  const bookings = 10;

  const similarEvents: SimilarEvent[] = await getSimilarEventsBySlug(slug);

  const agendaItems = parseStringArray(agenda);
  const tagItems = parseStringArray(tags);

  return (
    <section id="event">
      <div className="header">
        <h1>Event Description </h1>
        <p>{description}.</p>
      </div>

      <div className="details">
        {/* Left side - Event Content */}
        <div className="content">
          <Image
            src={image}
            alt="Event Banner"
            width={800}
            height={800}
            className="banner"
          />
          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>
          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calendar"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audience"
              label={audience}
            />
          </section>
          {agendaItems.length > 0 && <EventAgenda agendaItems={agendaItems} />}
          <section className="flex-col-gap-2">
            <h2>About the organizer</h2>
            <p>{organizer}</p>
          </section>
          {tagItems.length > 0 && <EventTags tags={tagItems} />}
        </div>
        {/* Right side - Event Booking */}
        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {bookings > 0 ? (
              <p className="text-sm">
                Join {bookings} people who have already booked their spot
              </p>
            ) : (
              <p className="text-sm"> Be the first to book your spot </p>
            )}

            <BookEvent eventId={_id} slug={slug} />
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length > 0 &&
            similarEvents.map((similarEvent) => (
              <EventCard key={similarEvent.slug} {...similarEvent} />
            ))}
        </div>
      </div>
    </section>
  );
};

const EventDetails = ({ params }: { params: Promise<{ slug: string }> }) => (
  <Suspense fallback={<EventDetailsSkeleton />}>
    <EventDetailsContent params={params} />
  </Suspense>
);

export default EventDetails;
