import Link from "next/link";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="registration-shell">
      <header className="registration-header">
        <div className="brand">AIUB Course Registration</div>
        <nav aria-label="Registration navigation" className="registration-nav">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course Detail</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>
      <main className="registration-content">{children}</main>
    </div>
  );
}
