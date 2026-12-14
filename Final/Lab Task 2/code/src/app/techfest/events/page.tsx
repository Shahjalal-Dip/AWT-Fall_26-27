"use client";

import { useState } from "react";
import { categories, events } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const visibleEvents = selectedCategory === "All"
    ? events
    : events.filter((event) => event.category === selectedCategory);

  return (
    <div>
      <h1 className="mb-5 text-3xl font-bold">Browse Events</h1>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const selected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={selected
                ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700"}
            >
              {category}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
