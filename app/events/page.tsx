import type { Metadata } from "next";
import { EventFilter } from "@/components/event-filter";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  const events = getEvents();

  return (
    <>
      <div className="page-intro">
        <h1>Events</h1>
        <p>Search by title or venue, or filter by category.</p>
      </div>
      <EventFilter events={events} />
    </>
  );
}
