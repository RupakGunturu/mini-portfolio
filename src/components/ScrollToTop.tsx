"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useScrollContainer } from "@/lib/scroll-context";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const containerRef = useScrollContainer();

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const onScroll = () => setVisible(container.scrollTop > 500);
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [containerRef]);

  const scrollToTop = () => {
    const container = containerRef?.current;
    if (container) container.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-[999] w-11 h-11 rounded-full border border-[hsl(var(--primary-sky))]
        flex items-center justify-center text-[hsl(var(--primary-sky))]
        bg-background/80 backdrop-blur-sm shadow-lg
        transition-all duration-300 hover:bg-[hsl(var(--primary-sky))] hover:text-white
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
