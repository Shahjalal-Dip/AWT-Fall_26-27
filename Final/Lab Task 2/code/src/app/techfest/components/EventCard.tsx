import type { TechFestEvent } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export default function EventCard({ event }: { event: TechFestEvent }) {
  const soldOut = event.booked >= event.seats;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <CategoryBadge category={event.category} />
        {soldOut && (
          <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
            Sold out
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
      <dl className="mt-3 space-y-1 text-sm text-slate-600">
        <div className="flex gap-2">
          <dt className="font-semibold">Date:</dt>
          <dd>{event.date}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold">Venue:</dt>
          <dd>{event.venue}</dd>
        </div>
      </dl>
      <div className="mt-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>
      <button
        type="button"
        disabled={soldOut}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {soldOut ? "Sold out" : "Book"}
      </button>
    </article>
  );
}
