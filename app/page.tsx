import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { getEvents } from "@/lib/events";

export default function HomePage() {
  const featured = getEvents().slice(0, 3);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">Explore upcoming campus events.</h1>
          <p>Explore workshops, club meetups, and activities across campus.</p>
          <Link className="button button-light" href="/events">Browse events <span aria-hidden="true">→</span></Link>
        </div>
        <div className="hero-schedule">
          <span>Sample schedule</span>
          <strong>January</strong>
          <span>2027</span>
        </div>
      </section>
      <section className="featured" aria-labelledby="featured-title">
        <div className="section-heading">
          <h2 id="featured-title">Featured events</h2>
          <Link href="/events">View all events <span aria-hidden="true">→</span></Link>
        </div>
        <div className="event-grid">
          {featured.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
    </>
  );
}
