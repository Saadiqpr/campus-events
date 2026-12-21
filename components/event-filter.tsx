"use client";

import { useState } from "react";
import type { CampusEvent } from "@/lib/events";
import { EventCard } from "./event-card";

export function EventFilter({ events }: { events: CampusEvent[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(events.map((event) => event.category))).sort();
  const search = query.trim().toLowerCase();

  const results = events.filter((event) => {
    const matchesCategory = category === "" || event.category === category;
    const searchable = [event.title, event.summary, event.venue, event.category]
      .join(" ")
      .toLowerCase();
    return matchesCategory && searchable.includes(search);
  });

  return (
    <>
      <div className="filter-panel">
        <label>
          Search events
          <input
            type="search"
            value={query}
            placeholder="Search by event or venue"
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.currentTarget.value)}>
            <option value="">All categories</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? "event" : "events"} shown
      </p>
      {results.length > 0 ? (
        <div className="event-grid">
          {results.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No matching events</h2>
          <button className="text-button" onClick={() => { setQuery(""); setCategory(""); }}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
