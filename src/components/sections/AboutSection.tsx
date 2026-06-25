"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useScrollContainer } from "@/lib/scroll-context";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const containerRef = useScrollContainer();
  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });

  const leftX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [-80, 0, 0, -40]
  );
  const rightX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [80, 0, 0, 40]
  );
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const lineScale = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    [0, 1, 1, 0]
  );

  return (
    <section ref={ref} id="section-about" className="relative" style={{ height: "150vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        {/* Ghost text */}
        <motion.div
          style={{ y: ghostY }}
          className="absolute pointer-events-none select-none font-rubik font-bold text-[clamp(8rem,18vw,22rem)] text-foreground/[0.03] tracking-tighter whitespace-nowrap left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          ABOUT
        </motion.div>

        {/* Center vertical line */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-1/2 top-0 bottom-0 w-px bg-border origin-top max-md:hidden"
        />

        {/* Left panel */}
        <motion.div
          style={{ x: leftX, opacity }}
          className="absolute left-0 top-0 bottom-0 w-1/2 flex items-center px-[8vw] max-md:w-full max-md:px-6"
        >
          <div>
            <span className="font-poppins text-[10px] tracking-[0.38em] text-[hsl(var(--primary-sky))] uppercase mb-4 block">
              About Me
            </span>
            <h2 className="font-rubik font-bold text-[clamp(2.4rem,5vw,5.5rem)] leading-[1.05] tracking-tighter">
              Making the{" "}
              <em className="italic text-[hsl(var(--primary-sky))]">Web</em>
              <br />
              Feel Alive
            </h2>
            <div className="flex gap-9 mt-8 flex-wrap">
              {[
                { n: "B.Tech", l: "Student" },
                { n: "2+", l: "Years Coding" },
                { n: "10+", l: "Projects" },
              ].map(({ n, l }) => (
                <div key={l}>
                  <div className="font-rubik font-bold text-[2rem] text-[hsl(var(--primary-sky))] leading-none">
                    {n}
                  </div>
                  <div className="font-poppins text-[9px] tracking-[0.3em] text-muted-foreground uppercase mt-1">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right panel */}
        <motion.div
          style={{ x: rightX, opacity }}
          className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center px-[8vw] max-md:hidden"
        >
          <div>
            <p className="font-poppins text-base leading-[1.9] text-muted-foreground max-w-[400px]">
              {portfolioConfig.about.bio}
            </p>
            <div className="flex gap-3 flex-wrap mt-9">
              <Link
                href="/about"
                className="font-poppins text-[10px] tracking-[0.18em] uppercase border border-border px-5 py-3 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] transition-all duration-200 hover:-translate-y-0.5"
              >
                About Me →
              </Link>
              {portfolioConfig.socialLinks.linkedin && (
                <Link
                  href={portfolioConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins text-[10px] tracking-[0.18em] uppercase border border-border px-5 py-3 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] transition-all duration-200 hover:-translate-y-0.5"
                >
                  LinkedIn →
                </Link>
              )}
              {portfolioConfig.socialLinks.github && (
                <Link
                  href={portfolioConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins text-[10px] tracking-[0.18em] uppercase border border-border px-5 py-3 text-muted-foreground hover:border-[hsl(var(--primary-sky))] hover:text-[hsl(var(--primary-sky))] transition-all duration-200 hover:-translate-y-0.5"
                >
                  GitHub →
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
