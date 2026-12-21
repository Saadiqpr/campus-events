import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent, getEvents } from "@/lib/events";
import { formatDate } from "@/lib/format-date";

type EventPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getEvents().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getEvent(id);
  return { title: event?.title ?? "Event not found" };
}

export default async function EventPage({ params }: EventPageProps) {
  const { id } = await params;
  const event = getEvent(id);
  if (!event) notFound();

  return (
    <article className="detail">
      <Link className="back-link" href="/events">← All events</Link>
      <div className="page-intro">
        <span className="category">{event.category}</span>
        <h1>{event.title}</h1>
        <p>{event.summary}</p>
      </div>
      <dl className="facts">
        <div><dt>Date</dt><dd><time dateTime={event.date}>{formatDate(event.date)}</time></dd></div>
        <div><dt>Time</dt><dd>{event.time}</dd></div>
        <div><dt>Venue</dt><dd>{event.venue}</dd></div>
      </dl>
      <h2>About this event</h2>
      <p>{event.description}</p>
    </article>
  );
}
