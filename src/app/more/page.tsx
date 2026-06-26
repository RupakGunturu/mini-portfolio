"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { PackagePlus, BookOpen, Lightbulb, Wrench, ArrowUpRight, Bug, ScrollText, Egg, Sun, Moon, Lock } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { useTheme } from "@/lib/theme";
import { useState, useEffect } from "react";

const sections = [
  {
    title: "Blogs & Articles",
    description: "Technical writing, tutorials, and insights on web development.",
    icon: BookOpen,
    href: "/blogs",
    gradient: "from-blue-400 via-indigo-400 to-purple-400",
    delay: 0.1,
  },
  {
    title: "Tips & Lifehacks",
    description: "Productivity tips, dev tricks, and useful shortcuts.",
    icon: Lightbulb,
    href: "/tips",
    gradient: "from-amber-400 via-orange-400 to-red-400",
    delay: 0.15,
  },
  {
    title: "Developer Tools",
    description: "Utility tools I built and curated recommendations.",
    icon: Wrench,
    href: "/tools",
    gradient: "from-green-400 via-emerald-400 to-teal-400",
    delay: 0.2,
  },
  {
    title: "Cheat Sheets",
    description: "Quick references and cheat sheets for developers.",
    icon: ScrollText,
    href: "/cheat-sheets",
    gradient: "from-violet-400 via-purple-400 to-fuchsia-400",
    delay: 0.25,
  },
];

const morePage = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Badge variant="secondary" className="gap-1.5 py-1">
          <PackagePlus className="h-4 w-4" />
          More
        </Badge>
        <div className="flex flex-col gap-6">
          <Heading>Discover & Explore.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Content, tools, and hidden surprises built into this portfolio.
            </p>
          </FramerWrapper>
        </div>

        {/* Main Sections */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
          {sections.slice(0, 3).map((section) => (
            <FramerWrapper key={section.href} y={20} delay={section.delay}>
              <Link href={section.href} className="block group">
                <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                  <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${section.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <span className="absolute top-6 right-6 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    <div className={`mb-3 w-8 h-8 rounded-lg bg-gradient-to-br ${section.gradient} flex items-center justify-center`}>
                      <section.icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{section.description}</p>
                  </div>
                </div>
              </Link>
            </FramerWrapper>
          ))}

          {/* Cheat Sheets */}
          <FramerWrapper y={20} delay={0.25}>
            <Link href="/cheat-sheets" className="block group">
              <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-6 right-6 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <div className="mb-3 w-8 h-8 rounded-lg bg-gradient-to-br from-violet-400 via-purple-400 to-fuchsia-400 flex items-center justify-center">
                    <ScrollText className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                    Cheat Sheets
                  </h3>
                  <p className="text-sm text-muted-foreground">Quick references and cheat sheets for developers.</p>
                </div>
              </div>
            </Link>
          </FramerWrapper>

          {/* Light / Dark Theme Toggle */}
          <FramerWrapper y={20} delay={0.35}>
            <button onClick={toggleTheme} className="block group w-full text-left">
              <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30" />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <div className="mb-3 w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                    {theme === "dark" ? <Moon className="w-4 h-4 text-white" /> : <Sun className="w-4 h-4 text-white" />}
                  </div>
                  <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                    {theme === "dark" ? "Dark Mode" : "Light Mode"}
                  </h3>
                  <p className="text-sm text-muted-foreground">Click to switch theme</p>
                </div>
              </div>
            </button>
          </FramerWrapper>
        </div>

        {/* Bug Hunt, Easter Eggs */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <FramerWrapper y={20} delay={0.25}>
            <Link href="/not-found" className="block group">
              <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30" />
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.4) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-6 right-6 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <div className="mb-3 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                    <Bug className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                    Bug Hunt
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Terminal-style typing game. Squash falling bugs!
                  </p>
                </div>
              </div>
            </Link>
          </FramerWrapper>

          <FramerWrapper y={20} delay={0.3}>
            {isMobile ? (
              <div className="block">
                <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card">
                  <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30" />
                  <div className="relative z-10 h-full flex flex-col justify-end p-6 opacity-60">
                    <div className="mb-3 w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
                      <Egg className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1">
                      Easter Eggs
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      12 hidden secrets. Can you find them all?
                    </p>
                  </div>
                  <div className="absolute inset-0 z-20 backdrop-blur-[2px] bg-black/5">
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <div className="rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 p-[2px] shadow-lg shadow-emerald-400/20">
                        <div className="rounded-full bg-card/90 backdrop-blur-sm p-3.5">
                          <Lock className="w-6 h-6 text-emerald-400" />
                        </div>
                      </div>
                      <div className="rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 p-[1px] shadow-lg shadow-emerald-400/10">
                        <div className="rounded-full bg-card/90 backdrop-blur-sm px-3 py-1">
                          <span className="text-[10px] font-poppins text-muted-foreground whitespace-nowrap">
                            Requires desktop
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/easter-eggs" className="block group">
                <div className="relative w-full min-h-[180px] overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                  <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30" />
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute top-6 right-6 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    <div className="mb-3 w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
                      <Egg className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                      Easter Eggs
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      12 hidden secrets. Can you find them all?
                    </p>
                  </div>
                </div>
              </Link>
            )}
          </FramerWrapper>
        </div>
      </div>
    </div>
  );
};

export default morePage;
