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
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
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
