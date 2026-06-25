"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useScrollContainer } from "@/lib/scroll-context";
import { portfolioConfig } from "@/config/portfolio.config";

export default function EducationSection() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useScrollContainer();
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const contentX = useTransform(scrollYProgress, [0, 0.25], [-60, 0]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={ref} id="section-education" className="relative" style={{ height: "150vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ghost text */}
        <motion.div
          style={{ y: ghostY }}
          className="absolute pointer-events-none select-none font-rubik font-bold text-[clamp(7rem,16vw,20rem)] text-foreground/[0.025] tracking-tighter whitespace-nowrap left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          EDU
        </motion.div>

        {/* Timeline vertical line */}
        <div className="absolute left-[8vw] top-0 bottom-0 w-px bg-border/40 max-md:hidden" />

        {/* Content */}
        <motion.div
          style={{ x: contentX, opacity }}
          className="absolute inset-0 max-md:top-14 flex items-center px-[8vw] gap-[10vw] max-md:px-6 max-md:flex-col max-md:justify-center"
        >
          {/* Left: section title */}
          <div className="flex-shrink-0 w-[34%] max-md:w-full">
            <span className="font-poppins text-[10px] tracking-[0.4em] text-[hsl(var(--primary-sky))] uppercase mb-5 block">
              Education
            </span>
            <h2 className="font-rubik font-bold text-[clamp(2.4rem,5vw,5.5rem)] leading-[1.20] tracking-tighter">
              Where I{" "}
              <em className="italic text-[hsl(var(--primary-sky))]">Learned</em>
              <br />
              to Build
            </h2>
          </div>

          {/* Right: education cards */}
          <div className="flex-1 flex flex-col gap-0 max-md:w-full">
            {portfolioConfig.education.map((edu, i) => (
              <motion.div
                key={i}
                className="border-l border-border pl-8 py-7 relative group transition-colors duration-300 hover:border-[hsl(var(--primary-sky))]"
                initial={{ x: 80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: i * 0.15,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-8 w-[9px] h-[9px] rounded-full bg-border group-hover:bg-[hsl(var(--primary-sky))] group-hover:scale-125 transition-all duration-300" />
                <div className="font-poppins text-[10px] tracking-[0.3em] text-[hsl(var(--primary-sky))] uppercase mb-2">
                  {edu.period}
                </div>
                <div className="font-rubik font-bold text-[clamp(1.15rem,2vw,1.65rem)] leading-snug mb-1.5">
                  {edu.degree}
                </div>
                <div className="font-poppins text-sm text-muted-foreground mb-3">
                  {edu.institution} — {edu.location}
                </div>
                <p className="font-poppins text-sm leading-[1.85] text-muted-foreground max-w-[500px]">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
