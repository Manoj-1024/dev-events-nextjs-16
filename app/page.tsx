import EventCard from "@/components/EventCard";
import ExploreBtn from "../components/ExploreBtn";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
const Home = async() => {

  const response = await fetch(`${BASE_URL}/api/events`);

  const events = await response.json();
  console.log(events);

  return (
    <section className="mt-10">
      <h1 className="text-center ">
        The hub for Every Dev <br /> Event you cant miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups and conferences, All in One Place
      </p>

      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events?.events.map((event :  any) => (
            <li className="decor-none event" key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
