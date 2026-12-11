import Link from "next/link";
import Image from "next/image";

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
    <Link href={`/events/${slug}`} id="event-card">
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
