import { isIP } from "node:net";

const windowMs = 60_000;
const maxTrackedClients = 4096;
const windows = new Map<string, { count: number; endsAt: number }>();

const configuredLimit = Number(process.env.EVENTS_RATE_LIMIT);
const requestsPerWindow = Number.isInteger(configuredLimit)
  && configuredLimit >= 1 && configuredLimit <= 1_000
  ? configuredLimit
  : 60;

function clientKey(request: Request) {
  if (process.env.VERCEL !== "1") return "local";
  const address = request.headers.get("x-vercel-forwarded-for")?.trim();
  return address && isIP(address) ? address : "unidentified";
}

export function waitForEventCapacity(request: Request) {
  const now = Date.now();
  const key = clientKey(request);
  const existing = windows.get(key);
  if (existing && existing.endsAt > now) {
    if (existing.count >= requestsPerWindow) return Math.ceil((existing.endsAt - now) / 1000);
    existing.count++;
    return null;
  }

  if (windows.size >= maxTrackedClients) {
    for (const [trackedKey, entry] of windows) {
      if (entry.endsAt <= now) windows.delete(trackedKey);
    }
    if (windows.size >= maxTrackedClients) return Math.ceil(windowMs / 1000);
  }
  windows.set(key, { count: 1, endsAt: now + windowMs });
  return null;
}
