"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-end overflow-hidden"
      style={{ height: "100vh", minHeight: "700px" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(26,20,16,0.3) 0%, rgba(26,20,16,0.1) 40%, rgba(26,20,16,0.75) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 px-16 pb-24 max-w-[900px] max-md:px-6 max-md:pb-16"
        style={{ textShadow: "0 1px 16px rgba(0,0,0,0.55)" }}
      >
        <p
          className="afu-1 inline-flex text-[0.72rem] font-medium tracking-[0.22em] uppercase mb-5 px-3 py-[0.3rem]"
          style={{
            color: "var(--gold)",
            background: "rgba(0,0,0,0.45)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(200,150,60,0.35)",
            textShadow: "none",
          }}
        >
          Est. 2018 · Forest District
        </p>

        <h1
          className="afu-2 leading-[0.95] mb-6"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            fontWeight: 900,
            color: "var(--cream)",
          }}
        >
          Where every
          <br />
          <em
            style={{
              fontStyle: "italic",
              fontWeight: 400,
              color: "var(--cream)",
            }}
          >
            dish tells
          </em>
          <br />
          a story.
        </h1>

        <p
          className="afu-3 text-[1.15rem] font-light max-w-[480px] leading-[1.7] mb-10"
          style={{
            fontFamily: "var(--font-cormorant)",
            color: "var(--cream)",
          }}
        >
          Modern European cuisine rooted in seasonal ingredients, crafted with
          intention. A place to slow down, gather, and savour.
        </p>

        <div className="afu-4 flex gap-5 items-center flex-wrap">
          <a
            href="#menu"
            className="inline-block px-10 py-4 text-[0.78rem] font-medium tracking-[0.14em] uppercase no-underline text-white transition-all duration-300 hover:translate-y-[-1px]"
            style={{ background: "var(--gold)" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = "#b5832e")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = "var(--gold)")
            }
          >
            Explore the Menu
          </a>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 text-[0.78rem] font-medium tracking-[0.14em] uppercase no-underline transition-colors duration-300 hover:text-[var(--gold)]"
            style={{ color: "var(--cream)" }}
          >
            Reserve a Table
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="afu-5 absolute bottom-10 right-16 flex flex-col items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase max-md:hidden"
        style={{
          color: "rgba(245,240,232,0.5)",
          writingMode: "vertical-rl",
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{ width: "1px", height: "50px", background: "rgba(245,240,232,0.3)" }}
        >
          <span
            className="absolute left-0 w-full h-full"
            style={{
              background: "var(--gold)",
              animation: "scrollLineMove 1.8s 1.5s infinite",
              top: "-100%",
            }}
          />
        </div>
        Scroll
      </div>
    </section>
  );
}
