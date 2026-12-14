import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHome() {
  return (
    <div>
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-6 text-white md:p-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-sky-100">
          January 10-13, 2026
        </p>
        <h1 className="text-4xl font-bold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-4 max-w-2xl text-base text-sky-100 md:text-lg">
          Explore exciting competitions, workshops, and showcases.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-3 font-bold text-indigo-700"
        >
          Register now
        </Link>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3" aria-label="Event statistics">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow">
          <strong className="block text-3xl text-sky-700">6</strong>
          <span className="text-sm text-slate-600">Events</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow">
          <strong className="block text-3xl text-sky-700">3</strong>
          <span className="text-sm text-slate-600">Categories</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow">
          <strong className="block text-3xl text-sky-700">560</strong>
          <span className="text-sm text-slate-600">Total Seats</span>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-5 text-2xl font-bold">Featured Events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
