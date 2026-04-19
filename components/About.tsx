"use client";
import { useReveal } from "@/hooks/useReveal";

export default function About() {
  const [ref1, visible1] = useReveal();
  const [ref2, visible2] = useReveal();

  return (
    <section
      id="about"
      className="grid gap-24 items-center px-16 py-24 max-md:grid-cols-1 max-md:gap-12 max-md:px-6 max-md:py-16"
      style={{
        gridTemplateColumns: "1fr 1fr",
        background: "var(--light)",
      }}
    >
      {/* Images */}
      <div
        ref={ref1}
        className={`reveal ${visible1 ? "visible" : ""} relative max-md:h-[350px]`}
        style={{ height: "560px" }}
      >
        <img
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900&q=80"
          alt="Restaurant interior"
          className="absolute top-0 left-0 object-cover"
          style={{ width: "78%", height: "80%" }}
        />
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
          alt="Signature dish"
          className="absolute bottom-0 right-0 object-cover"
          style={{
            width: "55%",
            height: "52%",
            border: "6px solid var(--light)",
          }}
        />
        {/* Badge */}
        <div
          className="absolute flex flex-col items-center justify-center text-center text-white rounded-full"
          style={{
            top: "52%",
            left: "60%",
            transform: "translate(-50%,-50%)",
            width: "90px",
            height: "90px",
            background: "var(--gold)",
            fontFamily: "var(--font-playfair)",
            fontSize: "0.7rem",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            boxShadow: "0 8px 30px rgba(200,150,60,0.4)",
          }}
        >
          <span style={{ fontSize: "1.6rem", fontWeight: 900, display: "block" }}>
            12
          </span>
          Years of
          <br />
          Excellence
        </div>
      </div>

      {/* Text */}
      <div
        ref={ref2}
        className={`reveal ${visible2 ? "visible" : ""} pl-4 max-md:pl-0`}
      >
        <p
          className="text-[0.7rem] font-medium tracking-[0.22em] uppercase mb-3"
          style={{ color: "var(--gold)" }}
        >
          Our Story
        </p>
        <h2
          className="leading-[1.1] mb-6"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
          }}
        >
          Food as a{" "}
          <em style={{ fontStyle: "italic", fontWeight: 400, color: "var(--sage)" }}>
            craft,
          </em>
          <br />
          dining as art.
        </h2>
        <p
          className="text-[1.2rem] font-medium leading-[1.9] mb-6"
          style={{ fontFamily: "var(--font-cormorant)", color: "#4a3f35" }}
        >
          FORÊT was born from a belief that great dining is more than
          sustenance—it&apos;s memory. Our kitchen is led by ingredients sourced
          within 100km, transformed with classical technique and modern soul.
          Every plate is a conversation between chef, season, and guest.
        </p>
        <p
          className="text-[1.2rem] font-medium leading-[1.9]"
          style={{ fontFamily: "var(--font-cormorant)", color: "#4a3f35" }}
        >
          Whether you join us for a weekday lunch or an intimate dinner,
          you&apos;ll find the same dedication to flavour, texture, and care that
          has defined us since we opened our doors.
        </p>

        {/* Stats */}
        <div
          className="flex gap-10 mt-10 pt-10 flex-wrap"
          style={{ borderTop: "1px solid var(--warm)" }}
        >
          {[
            { num: "240+", label: "Dishes Created" },
            { num: "18", label: "Local Suppliers" },
            { num: "4.9★", label: "Guest Rating" },
          ].map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "2.2rem",
                  fontWeight: 900,
                  color: "var(--gold)",
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <div
                className="text-[0.72rem] font-medium tracking-[0.1em] uppercase mt-1"
                style={{ color: "var(--sage)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
