"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { PackagePlus, Bug, Terminal, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const morePage = () => {
  return (
    <div className="h-dvh flex flex-col px-40 pt-14 pb-4 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden">
        <Badge variant="secondary" className="gap-1.5 py-1 ">
          <PackagePlus className="h-4 w-4" />
          More
        </Badge>
        <div className="flex flex-col gap-6">
          <Heading>Hidden Discoveries.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Interactive easter eggs and games built into this portfolio. Click to play or discover something hidden.
            </p>
          </FramerWrapper>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Bug Hunt Card — regular project-style */}
          <FramerWrapper y={20} delay={0.1}>
            <Link href="/not-found" className="block">
              <div className="relative w-full h-[340px] overflow-hidden border border-border rounded-xl bg-card group cursor-pointer transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.4) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-8 right-8 w-10 h-10 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <div className="mb-4 text-[hsl(var(--primary-sky))] opacity-80 group-hover:opacity-100 transition-opacity">
                    <Bug className="w-8 h-8" />
                  </div>
                  <h3 className="font-rubik font-bold text-[clamp(1.4rem,2.5vw,2rem)] leading-[.95] tracking-tighter text-foreground mb-3">
                    Bug Hunt
                  </h3>
                  <p className="font-poppins text-sm leading-[1.8] text-muted-foreground mb-5">
                    A terminal-style typing game. Squash falling bug words before they hit the ground. Multiple difficulties, boss fights, power-ups, and a leaderboard.
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {["Game", "Terminal", "Typing", "Challenge"].map((tag) => (
                      <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </FramerWrapper>

          {/* Easter Egg Card — CSS flip on hover */}
          <FramerWrapper y={20} delay={0.2}>
            <Link href="/" className="block">
              <div className="more-flip-card w-full h-[340px]">
                {/* Front */}
                <div className="more-flip-front relative w-full h-full overflow-hidden border border-border rounded-xl bg-card">
                  <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30" />
                  <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.4) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400" />
                  <span className="absolute top-8 right-8 w-10 h-10 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 z-10">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="relative z-10 h-full flex flex-col justify-end p-8">
                    <div className="mb-4 text-[hsl(var(--primary-sky))] opacity-80">
                      <Terminal className="w-8 h-8" />
                    </div>
                    <h3 className="font-rubik font-bold text-[clamp(1.4rem,2.5vw,2rem)] leading-[.95] tracking-tighter text-foreground mb-3">
                      Easter Egg
                    </h3>
                    <p className="font-poppins text-sm leading-[1.8] text-muted-foreground mb-5">
                      A hidden surprise for curious developers. Something special awaits those who look behind the scenes.
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {["Secret", "DevTools", "Hidden"].map((tag) => (
                        <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Back */}
                <div className="more-flip-back relative w-full h-full overflow-hidden border border-[hsl(var(--primary-sky))]/30 rounded-xl bg-gradient-to-br from-background to-[hsl(var(--primary-sky))]/5">
                  <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.4) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 gap-5">
                    <Terminal className="w-10 h-10 text-[hsl(var(--primary-sky))]" />
                    <h3 className="font-rubik font-bold text-xl text-foreground text-center">How to Discover</h3>
                    <div className="space-y-3 w-full max-w-[280px]">
                      {[
                        "Press F12 to open DevTools",
                        'Go to the "Console" tab',
                        "Look for the styled ASCII art",
                        "A hidden surprise is waiting 👀",
                      ].map((step, i) => (
                        <div key={i} className="flex items-start gap-2 font-mono text-xs text-muted-foreground">
                          <span className="text-[hsl(var(--primary-sky))] font-bold shrink-0">{i + 1}.</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                    <span className="mt-2 font-poppins text-[10px] tracking-[0.2em] uppercase text-[hsl(var(--primary-sky))]/60">
                      Click to explore
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </FramerWrapper>
        </div>
      </div>
    </div>
  );
};

export default morePage;
