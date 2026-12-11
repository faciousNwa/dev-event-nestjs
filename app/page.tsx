import ExploreBtn from "@/components/ExploreBtn";
import Navbar from "@/components/Navbar";
import EventCard from "@/components/EventCard";
// import { title } from "process";
import { events } from "@/lib/constants";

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

const page = () => {
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev </h1>
      <p className="text-center mt-5">Hackathons, Meetups, and Conference </p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events ">
          {events.map((event) => (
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
