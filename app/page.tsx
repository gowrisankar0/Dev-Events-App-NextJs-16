import EventCards from "@/components/EventCards";
import ExloreBtn from "@/components/ExloreBtn";
import React from "react";
import { events } from "../lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center font-semibold">
        The Hub for Every Dev <br /> Even You Can't Miss{" "}
      </h1>
      <p className="text-center mt-5">
        Hackathans , Meetups,and Confrences , All in one place
      </p>
      <ExloreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title} className="list-none">
              <EventCards {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
