"use client";

import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { menuData, type MenuItem } from "@/data/menu";

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div
      className="flex justify-between items-start gap-4 py-6 px-2 cursor-default transition-colors duration-200"
      style={{ borderBottom: "1px solid rgba(245,240,232,0.1)" }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.background =
          "rgba(245,240,232,0.03)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.background = "transparent")
      }
    >
      <div className="flex-1">
        <div
          className="text-[1.05rem] mb-1"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--cream)" }}
        >
          {item.name}
        </div>
        <div className="text-[0.78rem] leading-normal" style={{ color: "rgba(245,240,232,0.45)" }}>
          {item.desc}
        </div>
        {item.tag && (
          <span
            className="inline-block mt-1 text-[0.6rem] tracking-[0.12em] uppercase px-[0.4rem] py-[0.1rem]"
            style={{ color: "var(--sage)", border: "1px solid var(--sage)" }}
          >
            {item.tag}
          </span>
        )}
      </div>
      <div
        className="text-[1rem] font-bold whitespace-nowrap"
        style={{ fontFamily: "var(--font-playfair)", color: "var(--gold)" }}
      >
        {item.price} €
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState("breakfast");
  const [ref, visible] = useReveal();
  const [ref2, visible2] = useReveal();

  const active = menuData.find((c) => c.id === activeTab)!;

  return (
    <section
      id="menu"
      className="px-16 py-24 max-md:px-6 max-md:py-16"
      style={{ background: "var(--ink)", color: "var(--cream)" }}
    >
      {/* Header */}
      <div
        ref={ref}
        className={`reveal ${visible ? "visible" : ""} flex justify-between items-end mb-12 max-md:flex-col max-md:items-start max-md:gap-4`}
      >
        <div>
          <p
            className="text-[0.7rem] font-medium tracking-[0.22em] uppercase mb-3"
            style={{ color: "var(--gold)" }}
          >
            What We Serve
          </p>
          <h2
            className="leading-[1.1]"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
            }}
          >
            Today&apos;s{" "}
            <em
              style={{ fontStyle: "italic", fontWeight: 400, color: "var(--sage)" }}
            >
              Menu
            </em>
          </h2>
        </div>
        <p
          className="text-[1rem] italic max-w-[320px]"
          style={{
            fontFamily: "var(--font-cormorant)",
            color: "rgba(245,240,232,0.55)",
          }}
        >
          Our menu changes with the seasons. Prices in €.
        </p>
      </div>

      {/* Tabs */}
      <div
        ref={ref2}
        className={`reveal ${visible2 ? "visible" : ""} flex gap-1 mb-12 flex-wrap`}
      >
        {menuData.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className="px-6 py-2 text-[0.75rem] font-medium tracking-[0.12em] uppercase cursor-pointer border-[1.5px] transition-all duration-200"
            style={
              activeTab === cat.id
                ? { background: "var(--gold)", borderColor: "var(--gold)", color: "white" }
                : {
                    background: "transparent",
                    borderColor: "rgba(245,240,232,0.2)",
                    color: "rgba(245,240,232,0.55)",
                  }
            }
            onMouseEnter={(e) => {
              if (activeTab !== cat.id) {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== cat.id) {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(245,240,232,0.2)";
                (e.currentTarget as HTMLElement).style.color =
                  "rgba(245,240,232,0.55)";
              }
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        className="grid gap-0"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
      >
        {active.items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
