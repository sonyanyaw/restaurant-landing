"use client";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";

const photos = [
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80", alt: "Restaurant atmosphere", cls: "gal-1" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", alt: "Signature dish", cls: "gal-2" },
  { src: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=600&q=80", alt: "Fine dining", cls: "gal-3" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Bar area", cls: "gal-4" },
  { src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80", alt: "Chef plating", cls: "gal-5" },
  { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80", alt: "Coffee", cls: "gal-6" },
];

const gridStyles: Record<string, React.CSSProperties> = {
  "gal-1": { gridColumn: "1 / 6", gridRow: "1", height: "300px" },
  "gal-2": { gridColumn: "6 / 9", gridRow: "1", height: "300px" },
  "gal-3": { gridColumn: "9 / 13", gridRow: "1", height: "300px" },
  "gal-4": { gridColumn: "1 / 4", gridRow: "2", height: "240px" },
  "gal-5": { gridColumn: "4 / 9", gridRow: "2", height: "240px" },
  "gal-6": { gridColumn: "9 / 13", gridRow: "2", height: "240px" },
};

export default function Gallery() {
  const [ref, visible] = useReveal();
  const [ref2, visible2] = useReveal();

  return (
    <section
      id="gallery"
      className="px-16 py-24 max-md:px-6 max-md:py-16"
      style={{ background: "var(--cream)" }}
    >
      <div
        ref={ref}
        className={`reveal ${visible ? "visible" : ""} text-center mb-12`}
      >
        <p
          className="text-[0.7rem] font-medium tracking-[0.22em] uppercase mb-3"
          style={{ color: "var(--gold)" }}
        >
          Inside FORÊT
        </p>
        <h2
          className="leading-[1.1]"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
          }}
        >
          The{" "}
          <em style={{ fontStyle: "italic", fontWeight: 400, color: "var(--sage)" }}>
            experience
          </em>
        </h2>
      </div>

      {/* Desktop grid */}
      <div
        ref={ref2}
        className={`reveal ${visible2 ? "visible" : ""} hidden md:grid gap-3`}
        style={{ gridTemplateColumns: "repeat(12, 1fr)" }}
      >
        {photos.map((p) => (
          <div
            key={p.cls}
            className="relative overflow-hidden"
            style={gridStyles[p.cls]}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              className="object-cover block transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-105"
              sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            />
          </div>
        ))}
      </div>

      {/* Mobile grid */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        {photos.map((p) => (
          <div key={p.cls} className="relative overflow-hidden" style={{ height: "180px" }}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              className="object-cover block transition-transform duration-500 hover:scale-105"
              sizes="50vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
