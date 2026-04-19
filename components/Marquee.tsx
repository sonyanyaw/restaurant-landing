"use client";

const items = [
  "Seasonal Menus",
  "Craft Cocktails",
  "Sunday Brunch",
  "Private Dining",
  "Organic Wines",
  "Live Jazz Fridays",
  "Chef's Table",
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden whitespace-nowrap py-[1.1rem]"
      style={{ background: "var(--ink)" }}
    >
      <div className="inline-flex animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="px-10 text-[0.95rem] tracking-[0.04em]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              color: "var(--warm)",
            }}
          >
            {item}{" "}
            <span style={{ color: "var(--gold)", fontStyle: "normal" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
