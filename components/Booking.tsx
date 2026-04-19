"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

interface Errors {
  [key: string]: string;
}

const times = [
  "12:00","12:30","13:00","13:30","14:00",
  "18:00","18:30","19:00","19:30","20:00","20:30","21:00",
];
const guestOptions = [
  "1 guest","2 guests","3 guests","4 guests",
  "5 guests","6 guests","7 guests","8 guests","9+ guests (call us)",
];

const tomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
};

export default function Booking() {
  const [ref1, v1] = useReveal();
  const [ref2, v2] = useReveal();
  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", email: "", phone: "",
    date: "", time: "", guests: "", requests: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((err) => { const n = { ...err }; delete n[k]; return n; });
  };

  const validate = () => {
    const e: Errors = {};
    if (!form.firstName.trim()) e.firstName = "Please enter your first name.";
    if (!form.lastName.trim()) e.lastName = "Please enter your last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (form.phone.trim().length < 7) e.phone = "Please enter your phone number.";
    if (!form.date) e.date = "Please select a date.";
    if (!form.time) e.time = "Please select a time.";
    if (!form.guests) e.guests = "Please select guest count.";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
  };

  const inputStyle = (k: string): React.CSSProperties => ({
    fontFamily: "var(--font-dm-sans), sans-serif",
    fontSize: "0.9rem",
    padding: "0.75rem 1rem",
    border: `1.5px solid ${errors[k] ? "var(--rust)" : "var(--warm)"}`,
    background: "var(--light)",
    color: "var(--ink)",
    outline: "none",
    width: "100%",
    appearance: "none" as const,
  });

  return (
    <section
      id="booking"
      className="px-16 py-24 max-md:px-6 max-md:py-16"
      style={{ background: "var(--light)" }}
    >
      <div
        className="max-w-[1100px] mx-auto grid gap-24 items-start max-md:grid-cols-1 max-md:gap-12"
        style={{ gridTemplateColumns: "1fr 1.2fr" }}
      >
        {/* Info */}
        <div
          ref={ref1}
          className={`reveal ${v1 ? "visible" : ""}`}
        >
          <p className="text-[0.7rem] font-medium tracking-[0.22em] uppercase mb-3"
            style={{ color: "var(--gold)" }}>Reserve a Table</p>
          <h2 className="leading-[1.1] mb-6"
            style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}>
            Join us for
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 400, color: "var(--sage)" }}>an evening</em>
          </h2>
          <p className="text-[1.05rem] font-light leading-[1.8] mb-10"
            style={{ fontFamily: "var(--font-cormorant)", color: "#5a4f45" }}>
            Reservations are recommended, especially on weekends. For groups larger
            than 8 or private events, please call us directly — we&apos;d love to
            make it special.
          </p>
          <ul className="list-none flex flex-col gap-4">
            {[
              {
                icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.32h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.09 6.09l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.92 16.92z" />,
                text: "+49 30 1234 5678",
              },
              {
                icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
                text: "hello@foret-bistro.com",
              },
              {
                icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
                text: "Waldstraße 12, 10115 Berlin",
              },
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-[0.88rem]"
                style={{ color: "#5a4f45" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--warm)", color: "var(--gold)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2">
                    {item.icon}
                  </svg>
                </div>
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div
          ref={ref2}
          className={`reveal ${v2 ? "visible" : ""} p-10`}
          style={{ background: "white", boxShadow: "0 4px 40px rgba(0,0,0,0.08)" }}
        >
          {!submitted ? (
            <>
              <div className="text-[1.4rem] font-bold mb-7"
                style={{ fontFamily: "var(--font-playfair)" }}>Make a Reservation</div>

              {/* Name row */}
              <div className="grid grid-cols-2 gap-4 mb-5 max-md:grid-cols-1">
                {(["firstName", "lastName"] as const).map((k) => (
                  <div key={k} className="flex flex-col">
                    <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                      style={{ color: "#8a7a6a" }}>
                      {k === "firstName" ? "First Name" : "Last Name"}
                    </label>
                    <input
                      type="text"
                      value={form[k]}
                      onChange={set(k)}
                      placeholder={k === "firstName" ? "Elena" : "Müller"}
                      style={inputStyle(k)}
                    />
                    {errors[k] && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors[k]}</span>}
                  </div>
                ))}
              </div>

              {/* Email */}
              <div className="flex flex-col mb-5">
                <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                  style={{ color: "#8a7a6a" }}>Email</label>
                <input type="email" value={form.email} onChange={set("email")}
                  placeholder="elena@example.com" style={inputStyle("email")} />
                {errors.email && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors.email}</span>}
              </div>

              {/* Phone */}
              <div className="flex flex-col mb-5">
                <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                  style={{ color: "#8a7a6a" }}>Phone</label>
                <input type="tel" value={form.phone} onChange={set("phone")}
                  placeholder="+49 30 000 0000" style={inputStyle("phone")} />
                {errors.phone && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors.phone}</span>}
              </div>

              {/* Date + Time row */}
              <div className="grid grid-cols-2 gap-4 mb-5 max-md:grid-cols-1">
                <div className="flex flex-col">
                  <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                    style={{ color: "#8a7a6a" }}>Date</label>
                  <input type="date" value={form.date} onChange={set("date")}
                    min={tomorrow()} style={inputStyle("date")} />
                  {errors.date && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors.date}</span>}
                </div>
                <div className="flex flex-col">
                  <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                    style={{ color: "#8a7a6a" }}>Time</label>
                  <select value={form.time} onChange={set("time")} style={inputStyle("time")}>
                    <option value="">Select time</option>
                    {times.map((t) => <option key={t}>{t}</option>)}
                  </select>
                  {errors.time && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors.time}</span>}
                </div>
              </div>

              {/* Guests */}
              <div className="flex flex-col mb-5">
                <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                  style={{ color: "#8a7a6a" }}>Guests</label>
                <select value={form.guests} onChange={set("guests")} style={inputStyle("guests")}>
                  <option value="">Number of guests</option>
                  {guestOptions.map((g) => <option key={g}>{g}</option>)}
                </select>
                {errors.guests && <span className="text-[0.72rem] mt-1" style={{ color: "var(--rust)" }}>{errors.guests}</span>}
              </div>

              {/* Requests */}
              <div className="flex flex-col mb-6">
                <label className="text-[0.7rem] font-medium tracking-[0.12em] uppercase mb-2"
                  style={{ color: "#8a7a6a" }}>Special Requests</label>
                <textarea value={form.requests} onChange={set("requests")}
                  placeholder="Allergies, anniversary, high chair needed…"
                  rows={3}
                  style={{ ...inputStyle("requests"), resize: "vertical" }} />
              </div>

              <button
                onClick={submit}
                className="w-full py-4 text-[0.78rem] font-medium tracking-[0.14em] uppercase border-none cursor-pointer transition-colors duration-300"
                style={{ background: "var(--ink)", color: "var(--cream)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--gold)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--ink)")}
              >
                Confirm Reservation
              </button>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "#e8f5e9", color: "#4caf50" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="text-[1.3rem] font-bold mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}>Reservation Confirmed!</div>
              <p className="text-[0.9rem] leading-[1.6]" style={{ color: "#5a4f45" }}>
                Thank you for your booking. You&apos;ll receive a confirmation email
                shortly. We look forward to welcoming you to FORÊT.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
