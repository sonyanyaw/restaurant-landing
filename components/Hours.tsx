"use client";
import { useReveal } from "@/hooks/useReveal";

const hours = [
  { day: "Monday – Friday", time: "8:00 – 23:00" },
  { day: "Saturday", time: "9:00 – 24:00" },
  { day: "Sunday", time: "9:00 – 22:00" },
  { day: "Kitchen closes", time: "1 hr before" },
];

export default function Hours() {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} flex justify-center gap-20 flex-wrap px-16 py-10 max-md:gap-8 max-md:px-6`}
      style={{ background: "var(--gold)" }}
    >
      {hours.map((h) => (
        <div key={h.day} className="text-center text-white">
          <div
            className="text-[0.68rem] font-medium tracking-[0.18em] uppercase mb-1"
            style={{ opacity: 0.8 }}
          >
            {h.day}
          </div>
          <div
            className="text-[1.15rem] font-bold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {h.time}
          </div>
        </div>
      ))}
    </div>
  );
}
