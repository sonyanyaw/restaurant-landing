"use client";

export default function Footer() {
  return (
    <footer
      className="px-16 pt-16 pb-8 max-md:px-6"
      style={{ background: "var(--ink)", color: "var(--cream)" }}
    >
      <div
        className="grid gap-16 pb-12 mb-8 max-md:grid-cols-1 max-md:gap-10"
        style={{
          gridTemplateColumns: "2fr 1fr 1fr",
          borderBottom: "1px solid rgba(245,240,232,0.1)",
        }}
      >
        <div>
          <div
            className="text-[2rem] font-black tracking-[0.08em] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            FORÊT
          </div>
          <p
            className="text-[0.95rem] italic leading-[1.8] max-w-[280px]"
            style={{
              fontFamily: "var(--font-cormorant)",
              color: "rgba(245,240,232,0.5)",
            }}
          >
            Modern European cuisine rooted in the seasons. A bistro and café for
            those who believe in the pleasure of a well-made meal.
          </p>
        </div>

        {[
          {
            heading: "Navigate",
            links: [
              { label: "Our Story", href: "#about" },
              { label: "Menu", href: "#menu" },
              { label: "Gallery", href: "#gallery" },
              { label: "Reservations", href: "#booking" },
              { label: "Private Events", href: "#" },
            ],
          },
          {
            heading: "Visit",
            links: [
              { label: "Waldstraße 12", href: "#" },
              { label: "10115 Berlin", href: "#" },
              { label: "Mon–Fri: 8:00–23:00", href: "#" },
              { label: "Sat: 9:00–24:00", href: "#" },
              { label: "Sun: 9:00–22:00", href: "#" },
            ],
          },
        ].map((col) => (
          <div key={col.heading}>
            <div
              className="text-[0.68rem] font-medium tracking-[0.18em] uppercase mb-5"
              style={{ color: "var(--gold)" }}
            >
              {col.heading}
            </div>
            <ul className="list-none flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-[0.88rem] no-underline transition-colors duration-200 hover:text-[var(--cream)]"
                    style={{ color: "rgba(245,240,232,0.6)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="flex justify-between items-center text-[0.75rem] max-md:flex-col max-md:gap-4 max-md:text-center"
        style={{ color: "rgba(245,240,232,0.3)" }}
      >
        <span>© 2025 FORÊT Bistro & Café. All rights reserved.</span>
        <div className="flex gap-4">
          {["Instagram", "Facebook", "TripAdvisor"].map((s) => (
            <a
              key={s}
              href="#"
              className="no-underline tracking-[0.08em] transition-colors duration-200 hover:text-[var(--gold)]"
              style={{ color: "rgba(245,240,232,0.3)" }}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
