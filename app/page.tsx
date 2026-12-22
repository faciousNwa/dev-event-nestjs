import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import { IEvent } from "@/database";
// import { title } from "process";
// import { events } from "@/lib/constants";

// const events = [
//   {
//     image: "/images/event1.png",
//     title: "Event 1",
//     slug: "event-1",
//     location: "location-1",
//     date: "Date-1",
//     time: "Time-1",
//   },
// { image: "/images/event2.png", title: "Event 2" },

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const page = async () => {
  "use cache";
  if (!BASE_URL?.trim()) {
    throw new Error("NEXT_PUBLIC_BASE_URL is not set");
  }
  const response = await fetch(`${BASE_URL}/api/events`);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch events: ${response.status} ${response.statusText}`,
    );
  }
  const { events } = await response.json();
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev </h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Conference </p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events ">
          {events &&
            events.length > 0 &&
            events.map((event: IEvent) => (
              <li className="list-none" key={event.title}>
                <EventCard {...event} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};
export default page;
