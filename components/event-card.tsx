import Link from "next/link";
import type { CampusEvent } from "@/lib/events";
import { formatDate } from "@/lib/format-date";

export function EventCard({ event }: { event: CampusEvent }) {
  return (
    <article className="event-card">
      <div className="event-meta">
        <span className="category">{event.category}</span>
        <time dateTime={event.date}>{formatDate(event.date)}</time>
      </div>
      <h3><Link href={"/events/" + event.id}>{event.title}</Link></h3>
      <p>{event.summary}</p>
      <p className="venue">{event.venue}</p>
    </article>
  );
}
