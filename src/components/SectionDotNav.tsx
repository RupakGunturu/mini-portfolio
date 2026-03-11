"use client";
import { useState, useEffect } from "react";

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

  useEffect(() => {
    const update = () => {
      // Use viewport midpoint to decide the active section.
      // This works correctly for tall parallax sections (300vh etc.)
      // where IntersectionObserver thresholds can never be met.
      const mid = window.scrollY + window.innerHeight * 0.5;
      let current = 0;
      SECTIONS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = i;
      });
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    update(); // set correct dot on first render
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed right-7 top-1/2 -translate-y-1/2 z-[500] flex flex-col gap-3 max-md:hidden">
      {SECTIONS.map(({ id, label }, i) => (
        <button
          key={id}
          aria-label={`Go to ${label} section`}
          onClick={() =>
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
          }
          className={`w-[5px] h-[5px] rounded-full transition-all duration-300 ${
            i === active
              ? "scale-[1.8] bg-[hsl(var(--primary-sky))]"
              : "bg-border hover:bg-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
}
