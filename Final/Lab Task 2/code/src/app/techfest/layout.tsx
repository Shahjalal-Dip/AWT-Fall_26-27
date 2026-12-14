import Link from "next/link";
import type { ReactNode } from "react";

export default function TechFestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex items-center justify-between bg-slate-900 px-4 py-4 text-white md:px-8">
        <Link href="/techfest" className="text-lg font-bold">
          AIUB Tech Fest
        </Link>
        <div className="flex items-center gap-4 text-sm md:gap-6 md:text-base">
          <Link href="/techfest" className="hover:text-sky-300">Home</Link>
          <Link href="/techfest/events" className="hover:text-sky-300">Events</Link>
          <Link href="/techfest/register" className="hover:text-sky-300">Register</Link>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        {children}
      </main>
    </div>
  );
}
