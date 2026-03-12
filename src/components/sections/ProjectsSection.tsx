"use client";
import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const TAG_STYLES: Record<string, string> = {
  "Next.js": "bg-slate-100 text-slate-700 border-slate-200",
  Nextjs: "bg-slate-100 text-slate-700 border-slate-200",
  AI: "bg-purple-50 text-purple-700 border-purple-200",
  "Tailwind CSS": "bg-cyan-50 text-cyan-700 border-cyan-200",
  React: "bg-blue-50 text-blue-700 border-blue-200",
  Mongodb: "bg-emerald-50 text-emerald-700 border-emerald-200",
  MongoDB: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [counter, setCounter] = useState("01");

  const projects = portfolioConfig.projects;
  const totalStr = String(projects.length).padStart(2, "0");
  const sectionHeight = `${(projects.length + 1.5) * 100}vh`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const prevCounter = useRef("01");

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (p) => {
      const idx = Math.min(
        projects.length - 1,
        Math.floor(p * (projects.length + 0.5))
      );
      const newCounter = String(idx + 1).padStart(2, "0");
      if (newCounter !== prevCounter.current) {
        prevCounter.current = newCounter;
        setCounter(newCounter);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, projects.length]);

  const metricsRef = useRef({ scrollWidth: 0, innerWidth: 0 });

  useEffect(() => {
    const updateMetrics = () => {
      if (trackRef.current) {
        metricsRef.current = {
          scrollWidth: trackRef.current.scrollWidth,
          innerWidth: window.innerWidth,
        };
      }
    };
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const trackX = useTransform(scrollYProgress, (p) => {
    const { scrollWidth, innerWidth } = metricsRef.current;
    if (!scrollWidth || !innerWidth) return 0;
    return -p * (scrollWidth - innerWidth);
  });

  const labelY = useTransform(scrollYProgress, [0, 1], [0, -25]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={sectionRef} id="section-projects" style={{ height: sectionHeight }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Vertical label */}
        <motion.div
          style={{
            writingMode: "vertical-rl" as const,
            y: labelY,
            opacity,
          }}
          className="absolute left-11 top-1/2 -translate-y-1/2 font-poppins text-[10px] tracking-[0.38em] text-[hsl(var(--primary-sky))] uppercase z-10 max-md:hidden"
        >
          Projects
        </motion.div>

        {/* Counter */}
        <motion.div
          style={{ opacity }}
          className="absolute right-11 top-1/2 -translate-y-1/2 font-poppins text-[11px] text-muted-foreground z-10"
        >
          <span className="text-foreground font-medium">{counter}</span>
          {" / "}
          {totalStr}
        </motion.div>

        {/* Horizontal card track */}
        <motion.div
          ref={trackRef}
          style={{ x: trackX }}
          className="absolute top-0 left-0 h-full flex items-center will-change-transform"
        >
          {projects.map((proj, i) => (
            <div
              key={proj.title}
              className={`flex-shrink-0 w-[68vw] h-[78vh] relative overflow-hidden border border-border rounded-xl bg-card group max-md:w-[88vw] max-md:h-[70vh] ${
                i === 0 ? "ml-[14vw] mr-[2.5vw]" : "mx-[2.5vw]"
              }`}
            >
              {/* Subtle gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />

              {/* Grid texture */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.4) 1px,transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Corner link */}
              <Link
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${proj.title}`}
                className="absolute top-9 right-9 w-11 h-11 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] hover:rotate-45 transition-all duration-300 z-10"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              {/* Card content */}
              <div className="absolute bottom-11 left-11 right-11 z-10">
                <span className="font-poppins text-[9px] tracking-[0.4em] text-[hsl(var(--primary-sky))]/70 uppercase block mb-4">
                  {String(i + 1).padStart(3, "0")} — 2024
                </span>
                <h3 className="font-rubik font-bold text-[clamp(1.6rem,3vw,3rem)] leading-[.95] tracking-tighter text-foreground mb-3">
                  {proj.title}
                </h3>
                <p className="font-poppins text-sm leading-[1.8] text-muted-foreground max-w-[520px] mb-5">
                  {proj.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {proj.tags.map((tag) => {
                    const styles =
                      TAG_STYLES[tag] ||
                      "bg-gray-100 text-gray-700 border-gray-200";
                    return (
                      <span
                        key={tag}
                        className={`font-poppins text-[9px] tracking-[0.15em] uppercase border px-3 py-1 rounded-full ${styles}`}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
