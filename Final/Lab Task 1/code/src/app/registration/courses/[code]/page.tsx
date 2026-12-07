import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find(
    (item) => item.code.replace(" ", "-") === code,
  );

  if (!course) notFound();

  const missingPrerequisite = course.prereq.find(
    (prerequisite) => !student.completed.includes(prerequisite),
  );

  return (
    <article className="card detail-card">
      <p className="eyebrow">{course.code}</p>
      <h1>{course.name}</h1>
      <dl className="detail-grid">
        <div><dt>Credits</dt><dd>{course.credits}</dd></div>
        <div><dt>Prerequisite</dt><dd>{course.prereq.length ? course.prereq.join(", ") : "None"}</dd></div>
        <div><dt>Enrolled</dt><dd>{course.enrolled}/{MAX_SEATS}</dd></div>
        <div><dt>Status</dt><dd>{course.enrolled >= MAX_SEATS ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</dd></div>
      </dl>
      {missingPrerequisite ? (
        <p className="eligibility error-text">Not eligible: missing {missingPrerequisite}</p>
      ) : (
        <p className="eligibility success-text">Eligible</p>
      )}
    </article>
  );
}
