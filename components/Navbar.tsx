"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  const navBase =
    "fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300";
  const navScrolled = scrolled
    ? "bg-[#faf8f3]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.08)] py-4 px-16"
    : "py-6 px-16";

  return (
    <>
      <nav className={`${navBase} ${navScrolled}`}>
        <Link
          href="#home"
          className="font-playfair text-[1.6rem] font-black tracking-[0.08em] no-underline transition-colors duration-300"
          style={{ color: scrolled ? "var(--ink)" : "var(--cream)", fontFamily: "var(--font-playfair)" }}
        >
          FORÊT
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 list-none">
          {["about", "menu", "gallery", "booking"].map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-[0.78rem] font-medium tracking-[0.14em] uppercase no-underline transition-colors duration-300 hover:text-[var(--gold)]"
                style={{ color: scrolled ? "var(--ink)" : "rgba(245,240,232,0.85)" }}
              >
                {id === "booking" ? "Reserve" : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#booking"
          className="hidden md:inline-block text-[0.75rem] font-medium tracking-[0.14em] uppercase no-underline px-6 py-[0.65rem] border-[1.5px] transition-all duration-300 hover:bg-[var(--gold)] hover:border-[var(--gold)] hover:text-white"
          style={{
            borderColor: scrolled ? "var(--ink)" : "rgba(245,240,232,0.6)",
            color: scrolled ? "var(--ink)" : "var(--cream)",
          }}
        >
          Book a Table
        </a>

        {/* Hamburger */}
        <button
          className="flex md:hidden flex-col gap-[5px] p-1 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-[2px] transition-all duration-300"
            style={{
              background: scrolled ? "var(--ink)" : "var(--cream)",
              transform: menuOpen ? "translateY(7px) rotate(45deg)" : undefined,
            }}
          />
          <span
            className="block w-6 h-[2px] transition-all duration-300"
            style={{
              background: scrolled ? "var(--ink)" : "var(--cream)",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-[2px] transition-all duration-300"
            style={{
              background: scrolled ? "var(--ink)" : "var(--cream)",
              transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : undefined,
            }}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: "var(--ink)" }}>
          {["about", "menu", "gallery", "booking"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              className="no-underline transition-colors duration-200 hover:text-[var(--gold)]"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "2.5rem",
                color: "var(--cream)",
              }}
            >
              {id === "booking" ? "Reserve" : id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
