import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      <p className="subtitle">Select a course code to view full details.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Code</th><th>Course name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => (
              <tr key={course.code}>
                <td>
                  <Link href={`/registration/courses/${course.code.replace(" ", "-")}`}>
                    {course.code}
                  </Link>
                </td>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
                <td>{course.enrolled}/{MAX_SEATS}</td>
                <td>
                  {course.enrolled >= MAX_SEATS
                    ? <span className="full-badge">FULL</span>
                    : `${MAX_SEATS - course.enrolled} seats left`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
