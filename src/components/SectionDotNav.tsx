"use client";
import { useState, useEffect } from "react";
import { useScrollContainer } from "@/lib/scroll-context";

const SECTIONS = [
  { id: "section-hero", label: "Home" },
  { id: "section-about", label: "About" },
  { id: "section-skills", label: "Skills" },
  { id: "section-education", label: "Education" },
  { id: "section-projects", label: "Projects" },
  { id: "section-contact", label: "Contact" },
];

export default function SectionDotNav() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const containerRef = useScrollContainer();

  const scrollToSection = (id: string) => {
    const container = containerRef?.current;
    const el = document.getElementById(id);
    if (!el || !container) return;
    const top = el.getBoundingClientRect().top + container.scrollTop;
    // Non-hero sections fade in after scrollYProgress > 0.15.
    // Sections are ~280-300vh; adding 0.5*innerHeight ≈ scrollYProgress 0.17 → content visible.
    const offset = id === "section-hero" ? 0 : Math.round(container.clientHeight * 0.5);
    container.scrollTo({ top: top + offset, behavior: "smooth" });
  };

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    let ticking = false;
    let rafId: number | null = null;

    const update = () => {
      if (!ticking) {
        // Optimization: Prevent layout thrashing by throttling scroll event callbacks.
        // Expected Performance Impact: Reduces main thread blocking during scroll, improving rendering FPS and smoothness.
        rafId = window.requestAnimationFrame(() => {
          const mid = container.scrollTop + container.clientHeight * 0.5;
          let current = 0;
          SECTIONS.forEach(({ id }, i) => {
            const el = document.getElementById(id);
            if (el && el.offsetTop <= mid) current = i;
          });
          setActive(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    container.addEventListener("scroll", update, { passive: true });
    update(); // Initial call

    return () => {
      container.removeEventListener("scroll", update);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[500] flex flex-col items-center gap-0 max-md:hidden">
      {SECTIONS.map(({ id, label }, i) => (
        <div key={id} className="relative flex items-center">
          {/* connecting line above (skip first dot) */}
          {i > 0 && (
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 w-px transition-colors duration-300 ${
                i <= active
                  ? "bg-[hsl(var(--primary-sky))]/50"
                  : "bg-border/50"
              }`}
              style={{ height: "12px" }}
            />
          )}

          {/* tooltip label — left of dot */}
          <div
            className={`absolute right-[18px] whitespace-nowrap font-poppins text-[10px] tracking-[0.12em] uppercase
              px-2.5 py-1 rounded bg-background/90 border border-border/60 shadow-sm
              transition-all duration-200 pointer-events-none
              ${hovered === i ? "opacity-100 translate-x-0" : "opacity-0 translate-x-1"}
              ${i === active ? "text-[hsl(var(--primary-sky))]" : "text-muted-foreground"}`}
          >
            {label}
          </div>

          {/* dot */}
          <button
            aria-label={`Go to ${label}`}
            onClick={() => scrollToSection(id)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={`my-[6px] transition-all duration-300 rounded-full flex-shrink-0 ${
              i === active
                ? "w-2.5 h-2.5 bg-[hsl(var(--primary-sky))] shadow-[0_0_8px_2px_hsl(var(--primary-sky)/0.4)]"
                : hovered === i
                ? "w-[7px] h-[7px] bg-muted-foreground"
                : "w-[5px] h-[5px] bg-border"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

