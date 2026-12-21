import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { waitForEventCapacity } from "@/lib/event-rate-limit";
import { getEvents } from "@/lib/events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const eventQuery = z.strictObject({
  limit: z.string().regex(/^[1-9][0-9]?$/).transform(Number).optional(),
  view: z.enum(["public", "operations"]).optional(),
});
const nonCacheable = { "Cache-Control": "private, no-store" };

function canReadOperations(request: Request) {
  const token = process.env.CAMPUS_STATUS_TOKEN;
  const supplied = request.headers.get("authorization");
  if (!token || token.length < 32 || !supplied?.startsWith("Bearer ")) return false;

  const expected = Buffer.from(token);
  const presented = Buffer.from(supplied.slice("Bearer ".length));
  return expected.length === presented.length && timingSafeEqual(expected, presented);
}

export function GET(request: Request) {
  const retryAfter = waitForEventCapacity(request);
  if (retryAfter !== null) {
    return Response.json({ error: "Too many requests" }, {
      status: 429,
      headers: { ...nonCacheable, "Retry-After": String(retryAfter) },
    });
  }

  const params = new URL(request.url).searchParams;
  const uniqueParams = Object.fromEntries(params);
  const result = eventQuery.safeParse(uniqueParams);
  if (!result.success || params.size !== Object.keys(uniqueParams).length) {
    return Response.json({ error: "Invalid event query" }, {
      status: 400,
      headers: nonCacheable,
    });
  }

  if (result.data.view === "operations") {
    if (!canReadOperations(request)) {
      return Response.json({ error: "Authorization required" }, {
        status: 401,
        headers: { ...nonCacheable, "WWW-Authenticate": "Bearer" },
      });
    }
    return Response.json(
      { campusConfigured: Boolean(process.env.CAMPUS_REGION?.trim()) },
      { headers: nonCacheable },
    );
  }

  const events = getEvents().slice(0, result.data.limit).map(
    ({ id, title, category, date, time, venue, summary }) => ({
      id, title, category, date, time, venue, summary,
    }),
  );
  return Response.json({ events }, { headers: nonCacheable });
}
