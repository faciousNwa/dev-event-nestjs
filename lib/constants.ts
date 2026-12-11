export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "Next.js Conf 2026",
    image: "/images/event1.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA",
    date: "Oct 15, 2026",
    time: "9:00 AM",
  },
  {
    title: "React Summit US 2027",
    image: "/images/event2.png",
    slug: "react-summit-us-2027",
    location: "Austin, TX",
    date: "Mar 12–13, 2027",
    time: "10:00 AM",
  },
  {
    title: "KubeCon + CloudNativeCon EU 2027",
    image: "/images/event3.png",
    slug: "kubecon-eu-2027",
    location: "Paris, France",
    date: "Apr 6–9, 2027",
    time: "9:30 AM",
  },
  {
    title: "Google I/O 2027",
    image: "/images/event4.png",
    slug: "google-io-2027",
    location: "Mountain View, CA",
    date: "May 2027",
    time: "10:00 AM",
  },
  {
    title: "Apple WWDC 2027",
    image: "/images/event5.png",
    slug: "apple-wwdc-2027",
    location: "Cupertino, CA",
    date: "Jun 2027",
    time: "10:00 AM",
  },
  {
    title: "Vue.js Amsterdam 2027",
    image: "/images/event6.png",
    slug: "vuejs-amsterdam-2027",
    location: "Amsterdam, Netherlands",
    date: "Feb 2027",
    time: "9:00 AM",
  },
  {
    title: "GitHub Universe 2027",
    image: "/images/event-full.png",
    slug: "github-universe-2027",
    location: "San Francisco, CA",
    date: "Sep 2027",
    time: "9:00 AM",
  },
];
