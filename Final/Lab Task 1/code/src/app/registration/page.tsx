import Link from "next/link";
import { student } from "./data";

export default function RegistrationHome() {
  return (
    <div>
      <section className="hero">
        <p className="eyebrow">Student Portal</p>
        <h1>Welcome, {student.name}</h1>
        <p>Student ID: <strong>{student.id}</strong></p>
      </section>

      <section className="card">
        <h2>Completed Courses</h2>
        {student.completed.length ? (
          <ul className="course-pills">
            {student.completed.map((code) => <li key={code}>{code}</li>)}
          </ul>
        ) : (
          <p>No completed courses.</p>
        )}
      </section>

      <section className="card">
        <h2>Registration Rules</h2>
        <ol className="rules-list">
          <li><strong>No duplicate:</strong> A course cannot be registered twice.</li>
          <li><strong>Prerequisite:</strong> Every prerequisite must already be completed.</li>
          <li><strong>Seat limit:</strong> A course must have fewer than 40 students.</li>
          <li><strong>Credit limit:</strong> Registered credits plus course credits cannot exceed 17.</li>
        </ol>
        <Link className="primary-link" href="/registration/courses">Start Registration</Link>
      </section>
    </div>
  );
}
