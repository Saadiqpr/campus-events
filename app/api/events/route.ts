import { getEvents } from "@/lib/events";

export const dynamic = "force-dynamic";

export function GET() {
  const campusConfigured = Boolean(process.env.CAMPUS_REGION?.trim());

  return Response.json({
    campusConfigured,
    events: getEvents().map(({ id, title, category, date, time, venue, summary }) => ({
      id,
      title,
      category,
      date,
      time,
      venue,
      summary,
    })),
  });
}
