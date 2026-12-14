export default function CategoryBadge({ category }: { category: string }) {
  const badgeClass =
    category === "Coding"
      ? "rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700"
      : category === "Workshop"
        ? "rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700"
        : category === "Showcase"
          ? "rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700"
          : "rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700";

  return (
    <span className={badgeClass}>{category}</span>
  );
}
