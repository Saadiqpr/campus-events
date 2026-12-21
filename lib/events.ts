import records from "@/data/events.json";

export type CampusEvent = (typeof records)[number];

export function getEvents() {
  return records;
}

export function getEvent(id: string) {
  return records.find((event) => event.id === id);
}
