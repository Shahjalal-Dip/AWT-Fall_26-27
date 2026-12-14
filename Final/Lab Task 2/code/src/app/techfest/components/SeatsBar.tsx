export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const percentage = Math.min(100, (booked / seats) * 100);
  const isFull = booked >= seats;

  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-slate-600">
        <span>Seats</span>
        <span>{booked}/{seats} booked</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-gray-200">
        <div
          className={isFull ? "h-full rounded-full bg-red-500" : "h-full rounded-full bg-blue-500"}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
