"use client";
import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useScrollContainer } from "@/lib/scroll-context";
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
  const trackContainerRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const containerRef = useScrollContainer();

  const projects = portfolioConfig.projects;
  const totalStr = String(projects.length).padStart(2, "0");
  const sectionHeight = `${(projects.length + 2.5) * 100}vh`;

  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: sectionRef,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  // Optimization: Animate the text content directly bypassing React re-renders.
  // Instead of storing the scroll position in state and triggering hundreds of
  // re-renders of the large ProjectsSection component while scrolling, we pass
  // a MotionValue directly to a motion element.
  // Expected Performance Impact: Reduces React renders during scrolling from
  // 60fps (max continuous updates) to 0 renders, significantly improving scroll smoothness and CPU usage.
  const counterValue = useTransform(scrollYProgress, (p) => {
    const idx = Math.min(
      projects.length - 1,
      Math.floor(p * (projects.length + 0.5))
    );
    return String(idx + 1).padStart(2, "0");
  });

  useEffect(() => {
    const updateMaxScroll = () => {
      if (!trackRef.current || !trackContainerRef.current) return;
      const containerWidth = trackContainerRef.current.clientWidth;
      setMaxScroll(-(trackRef.current.scrollWidth - containerWidth));
    };
    updateMaxScroll();
    const observer = new ResizeObserver(updateMaxScroll);
    if (trackContainerRef.current) observer.observe(trackContainerRef.current);
    return () => observer.disconnect();
  }, [projects]);

  const trackX = useTransform(scrollYProgress, (p) => {
    return Math.min(1, p / 0.85) * maxScroll;
  });

  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentY = useTransform(scrollYProgress, [0.1, 0.5], [50, 0]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.95, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={sectionRef} id="section-projects" className="relative" style={{ height: sectionHeight }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ghost text */}
        <motion.div
          style={{ y: ghostY }}
          className="absolute pointer-events-none select-none font-rubik font-bold text-[clamp(7rem,16vw,20rem)] text-foreground/[0.025] tracking-tighter whitespace-nowrap left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          PROJECTS
        </motion.div>

        {/* Content: heading + track stacked vertically */}
        <div className="absolute inset-0 flex flex-col justify-center px-[8vw] z-10 max-md:px-6">
          <motion.div style={{ y: contentY, opacity }} className="mb-6 max-md:mb-4">
            <span className="font-poppins text-[10px] tracking-[0.4em] text-[hsl(var(--primary-sky))] uppercase block">
              Featured Work
            </span>
          </motion.div>

          <div ref={trackContainerRef} className="overflow-hidden" style={{ height: "78vh" }}>
            <motion.div
              ref={trackRef}
              style={{ x: trackX }}
              className="flex items-center h-full"
            >
              {projects.map((proj, i) => (
                <Link
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={proj.title}
                  aria-label={`Visit ${proj.title}`}
                  className={`flex-shrink-0 w-[68vw] h-[78vh] relative overflow-hidden border border-border rounded-xl bg-card group max-md:w-[88vw] max-md:h-[80vh] block cursor-pointer ${
                    i === 0 ? "ml-0 mr-[2.5vw]" : "mx-[2.5vw]"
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

                  {/* Corner arrow (decorative) */}
                  <span className="absolute top-9 right-9 w-11 h-11 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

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
                </Link>
              ))}
              <div className="flex-shrink-0 w-[6vw]" />
            </motion.div>
          </div>
        </div>

        {/* Counter */}
        <motion.div
          style={{ opacity }}
          className="absolute right-11 top-1/2 -translate-y-1/2 font-poppins text-[11px] text-muted-foreground z-10"
        >
          <motion.span className="text-foreground font-medium">{counterValue}</motion.span>
          {" / "}
          {totalStr}
        </motion.div>
      </div>
    </section>
  );
}
