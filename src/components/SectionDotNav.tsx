"use client";
import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  { id: "section-hero", label: "Home" },
  { id: "section-about", label: "About" },
  { id: "section-skills", label: "Skills" },
  { id: "section-education", label: "Education" },
  { id: "section-projects", label: "Projects" },
  { id: "section-contact", label: "Contact" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  // Non-hero sections fade in after scrollYProgress > 0.15.
  // Sections are ~280-300vh; adding 0.5*innerHeight ≈ scrollYProgress 0.17 → content visible.
  const offset = id === "section-hero" ? 0 : Math.round(window.innerHeight * 0.5);
  window.scrollTo({ top: top + offset, behavior: "smooth" });
}

export default function SectionDotNav() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  // Optimization: use a ref to store the animation frame ID to throttle scroll events
  // This prevents layout thrashing by ensuring updates happen at most once per frame.
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      // Optimization: Read operations (scrollY, innerHeight, offsetTop)
      // are done inside the requestAnimationFrame block
      const mid = window.scrollY + window.innerHeight * 0.5;
      let current = 0;
      SECTIONS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = i;
      });

      // Optimization: Use a functional state update to prevent redundant re-renders
      // if the active section hasn't actually changed.
      setActive(prev => (prev !== current ? current : prev));

      // Reset the frame ref so the next scroll event can schedule a new frame
      frameRef.current = null;
    };

    const onScroll = () => {
      // Only schedule a new frame if one isn't already pending
      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Initial call to set the active section correctly
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      // Clean up any pending animation frame to prevent memory leaks and state updates on unmounted components
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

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

