"use client";

import { useState } from "react";
import { Course, initialCourses, MAX_CREDITS, MAX_SEATS, student } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (course: Course) => void;
}) {
  return (
    <tr>
      <td><strong>{course.code}</strong></td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled}/{MAX_SEATS}
        {course.enrolled >= MAX_SEATS
          ? <span className="full-badge">FULL</span>
          : <span className="seats-left">{MAX_SEATS - course.enrolled} seats left</span>}
      </td>
      <td>
        <button className="take-button" type="button" onClick={() => onTake(course)}>Take</button>
      </td>
    </tr>
  );
}

function RegisteredList({
  courses,
  onDrop,
}: {
  courses: Course[];
  onDrop: (course: Course) => void;
}) {
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <aside className="card registered-panel">
      <h2>Registered Courses</h2>
      {courses.length === 0 ? (
        <p className="empty-state">No courses registered yet.</p>
      ) : (
        <ul className="registered-list">
          {courses.map((course) => (
            <li key={course.code}>
              <div>
                <strong>{course.code}</strong>
                <span>{course.name} ({course.credits} cr)</span>
              </div>
              <button type="button" onClick={() => onDrop(course)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p className="credit-total">Total credits: <strong>{totalCredits} / {MAX_CREDITS}</strong></p>
    </aside>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const takeCourse = (course: Course) => {
    if (registered.some((item) => item.code === course.code)) {
      setMessage({ text: `You have already taken ${course.name}.`, type: "error" });
      return;
    }

    const missingPrerequisite = course.prereq.find(
      (prerequisite) => !student.completed.includes(prerequisite),
    );
    if (missingPrerequisite) {
      setMessage({
        text: `Cannot take ${course.name}. Prerequisite not completed: ${missingPrerequisite}`,
        type: "error",
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.name} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    const currentCredits = registered.reduce((sum, item) => sum + item.credits, 0);
    if (currentCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${currentCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered((current) => [...current, course]);
    setCourses((current) =>
      current.map((item) =>
        item.code === course.code ? { ...item, enrolled: item.enrolled + 1 } : item,
      ),
    );
    setMessage({ text: `${course.name} registered successfully.`, type: "success" });
  };

  const dropCourse = (course: Course) => {
    setRegistered((current) => current.filter((item) => item.code !== course.code));
    setCourses((current) =>
      current.map((item) =>
        item.code === course.code ? { ...item, enrolled: item.enrolled - 1 } : item,
      ),
    );
    setMessage({ text: `${course.name} dropped successfully.`, type: "success" });
  };

  return (
    <div>
      <div className="student-summary">
        <div><span>Student</span><strong>{student.name}</strong></div>
        <div><span>ID</span><strong>{student.id}</strong></div>
        <div><span>Completed</span><strong>{student.completed.join(", ")}</strong></div>
      </div>

      {message && (
        <div className={`message ${message.type}`} role="status">
          {message.text}
        </div>
      )}

      <div className="register-layout">
        <section>
          <h1>Course Registration</h1>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th><th>Course name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <CourseRow key={course.code} course={course} onTake={takeCourse} />
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <RegisteredList courses={registered} onDrop={dropCourse} />
      </div>
    </div>
  );
}
