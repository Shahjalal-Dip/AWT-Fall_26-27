"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { events } from "../data";

type FormErrors = {
  name?: string;
  email?: string;
  eventId?: string;
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [successEvent, setSuccessEvent] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = "Name is required.";
    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!eventId) nextErrors.eventId = "Please select an event.";

    setErrors(nextErrors);
    setSuccessEvent("");

    if (Object.keys(nextErrors).length === 0) {
      const selectedEvent = events.find((item) => item.id === Number(eventId));
      setSuccessEvent(selectedEvent?.title ?? "");
    }
  }

  return (
    <div className="py-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg md:p-8"
      >
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Register for an Event</h1>

        {successEvent && (
          <div className="mb-5 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
            Registration successful for <strong>{successEvent}</strong>!
          </div>
        )}

        <div className="mb-5">
          <label htmlFor="name" className="mb-2 block font-semibold text-slate-700">
            Name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name
              ? "w-full rounded-lg border border-red-500 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              : "w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="mb-2 block font-semibold text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email
              ? "w-full rounded-lg border border-red-500 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              : "w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div className="mb-6">
          <label htmlFor="event" className="mb-2 block font-semibold text-slate-700">
            Event
          </label>
          <select
            id="event"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className={errors.eventId
              ? "w-full rounded-lg border border-red-500 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              : "w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"}
            aria-invalid={Boolean(errors.eventId)}
          >
            <option value="">Select an event</option>
            {events.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          {errors.eventId && <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-bold text-white hover:bg-blue-700"
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
}
