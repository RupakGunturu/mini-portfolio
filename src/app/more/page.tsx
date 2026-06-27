"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import {
  PackagePlus, BookOpen, Lightbulb, Wrench, ScrollText, Bug, Egg, Sun, Moon, Lock,
  History, Zap, Layers, AlertTriangle, Trophy, Gem, BookMarked, FileWarning, Timer, Target, Users,
  Flame, Palette, Atom, Globe, Paintbrush, Terminal, Rocket,
} from "lucide-react";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { useTheme } from "@/lib/theme";
import { useState, useEffect } from "react";
import Masonry from "react-masonry-css";
import MoreCard from "@/components/more/MoreCard";

const topCards = [
  { title: "Blogs & Articles", description: "Technical writing, tutorials, and insights on web development.", icon: BookOpen, href: "/blogs", gradient: "from-blue-400 via-indigo-400 to-purple-400", size: "md" as const, delay: 0.1 },
  { title: "Tips & Lifehacks", description: "Productivity tips, dev tricks, and useful shortcuts.", icon: Lightbulb, href: "/tips", gradient: "from-amber-400 via-orange-400 to-red-400", size: "md" as const, delay: 0.15 },
  { title: "Developer Tools", description: "Utility tools I built and curated recommendations.", icon: Wrench, href: "/tools", gradient: "from-green-400 via-emerald-400 to-teal-400", size: "md" as const, delay: 0.2 },
  { title: "Cheat Sheets", description: "Quick references and cheat sheets for developers.", icon: ScrollText, href: "/cheat-sheets", gradient: "from-violet-400 via-purple-400 to-fuchsia-400", size: "md" as const, delay: 0.25 },
];

const batch1 = [
  { title: "Changelog", description: "A running log of every update, improvement, and fix on this site.", icon: History, href: "/changelog", gradient: "from-slate-400 to-zinc-400", size: "lg" as const, delay: 0.1 },
  { title: "Resource Drop", description: "Curated developer links — tools, reads, repos, and courses — updated weekly.", icon: Zap, href: "/resource-drop", gradient: "from-yellow-400 to-orange-400", size: "sm" as const, delay: 0.15 },
  { title: "Stack Breakdown", description: "Real product tech stacks explained. First up: Swiggy.", icon: Layers, href: "/stack-breakdown", gradient: "from-cyan-400 to-indigo-400", size: "lg" as const, delay: 0.2 },
  { title: "Bug of the Week", description: "One common bug broken down. Why it happens. How to fix it.", icon: AlertTriangle, href: "/bug-of-the-week", gradient: "from-red-400 to-pink-400", size: "sm" as const, delay: 0.25 },
  { title: "Framework Wars", description: "Two frameworks. Honest comparison. Clear verdict.", icon: Trophy, href: "/framework-wars", gradient: "from-purple-400 to-fuchsia-400", size: "lg" as const, delay: 0.3 },
  { title: "GitHub Gems", description: "Underrated GitHub repos worth starring. Handpicked weekly.", icon: Gem, href: "/github-gems", gradient: "from-emerald-400 to-teal-400", size: "sm" as const, delay: 0.35 },
];

const batch2 = [
  { title: "Dev Vocabulary", description: "Every developer term explained in one sentence. No jargon, no fluff.", icon: BookMarked, href: "/dev-vocabulary", gradient: "from-indigo-400 to-violet-400", size: "sm" as const, delay: 0.1 },
  { title: "Behind the Error", description: "What HTTP status codes actually mean. Decoded, categorized, remembered.", icon: FileWarning, href: "/behind-the-error", gradient: "from-rose-400 to-pink-400", size: "lg" as const, delay: 0.15 },
  { title: "Concept in 60s", description: "One dev concept. 60 seconds. Clear enough to explain to a friend.", icon: Timer, href: "/concept-in-60s", gradient: "from-orange-400 to-amber-400", size: "sm" as const, delay: 0.2 },
  { title: "Challenge of the Week", description: "A coding challenge every week. Solve it, learn something, move on.", icon: Target, href: "/challenge-of-the-week", gradient: "from-blue-400 to-cyan-400", size: "lg" as const, delay: 0.25 },
  { title: "Collab Corner", description: "PR etiquette, Git workflows, and how to not annoy your teammates.", icon: Users, href: "/collab-corner", gradient: "from-teal-400 to-emerald-400", size: "sm" as const, delay: 0.3 },
  { title: "Code Roast", description: "Bad code reviewed honestly. Each roast comes with a fix and a lesson.", icon: Flame, href: "/code-roast", gradient: "from-red-400 to-orange-400", size: "lg" as const, delay: 0.35 },
];

const batch3 = [
  { title: "CSS Magic", description: "CSS tricks that make your UIs look polished. Centering, layouts, animations.", icon: Palette, href: "/css-magic", gradient: "from-pink-400 to-rose-400", size: "lg" as const, delay: 0.1 },
  { title: "React Deep Dive", description: "React hooks, patterns, and internals explained with real examples.", icon: Atom, href: "/react-deep-dive", gradient: "from-sky-400 to-blue-400", size: "sm" as const, delay: 0.15 },
  { title: "API Explorer", description: "Free public APIs you can use for your next project. No auth needed.", icon: Globe, href: "/api-explorer", gradient: "from-green-400 to-emerald-400", size: "lg" as const, delay: 0.2 },
  { title: "Dev Design", description: "UI/UX rules for developers who cannot design. Spacing, fonts, colors.", icon: Paintbrush, href: "/dev-design", gradient: "from-violet-400 to-purple-400", size: "sm" as const, delay: 0.25 },
  { title: "CLI Power", description: "Terminal shortcuts and commands that save you hours every week.", icon: Terminal, href: "/cli-power", gradient: "from-gray-400 to-slate-400", size: "lg" as const, delay: 0.3 },
  { title: "Side Project", description: "Project ideas and execution tips. Build something this weekend.", icon: Rocket, href: "/side-project", gradient: "from-orange-400 to-red-400", size: "sm" as const, delay: 0.35 },
];

const masonryBreakpoints = { default: 3, 1024: 2, 640: 1 };

const morePage = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const eggsOverlay = (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
      <div className="rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 p-[2px] shadow-lg shadow-emerald-400/20">
        <div className="rounded-full bg-card/90 backdrop-blur-sm p-3.5">
          <Lock className="w-6 h-6 text-emerald-400" />
        </div>
      </div>
      <div className="rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 p-[1px] shadow-lg shadow-emerald-400/10">
        <div className="rounded-full bg-card/90 backdrop-blur-sm px-3 py-1">
          <span className="text-[10px] font-poppins text-muted-foreground whitespace-nowrap">Requires desktop</span>
        </div>
      </div>
    </div>
  );

  const allCards = [
    ...(isMobile
      ? [{ icon: Bug, title: "Bug Hunt", description: "Terminal-style typing game. Squash falling bugs!", href: "/not-found" as const, gradient: "from-blue-400 to-purple-400", size: "md" as const }]
      : [{ icon: Bug, title: "Bug Hunt", description: "Terminal-style typing game. Squash falling bugs!", href: "/not-found" as const, gradient: "from-blue-400 to-purple-400", size: "md" as const }]
    ),
    ...(isMobile
      ? [{ icon: Egg, title: "Easter Eggs", description: "12 hidden secrets. Can you find them all?", href: undefined as string | undefined, gradient: "from-emerald-400 to-teal-400", size: "lg" as const, overlay: eggsOverlay }]
      : [{ icon: Egg, title: "Easter Eggs", description: "12 hidden secrets. Can you find them all?", href: "/easter-eggs" as const, gradient: "from-emerald-400 to-teal-400", size: "lg" as const }]
    ),
    ...batch1, ...batch2, ...batch3,
  ];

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

        {/* Top row: Blogs, Tips, Tools, Cheat Sheets, Theme Toggle */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
          {topCards.map((card) => (
            <FramerWrapper key={card.href} y={20} delay={card.delay}>
              <MoreCard {...card} />
            </FramerWrapper>
          ))}
          <FramerWrapper y={20} delay={0.3}>
            <MoreCard
              icon={Sun}
              title={theme === "dark" ? "Dark Mode" : "Light Mode"}
              description="Click to switch theme"
              gradient="from-yellow-400 to-orange-400"
              size="md"
              asButton
              onButtonClick={toggleTheme}
              buttonIcon={theme === "dark" ? Moon : Sun}
            />
          </FramerWrapper>
        </div>

        {/* Masonry: everything else */}
        <div className="w-full mt-2">
          <Masonry breakpointCols={masonryBreakpoints} className="more-grid" columnClassName="more-grid_column">
            {allCards.map((card, i) => (
              <FramerWrapper key={card.title} y={20} delay={0.05 * (i % 6)}>
                {"href" in card && card.href ? (
                  <MoreCard icon={card.icon as any} title={card.title} description={card.description} href={card.href!} gradient={card.gradient} size={card.size as any} />
                ) : (
                  <MoreCard icon={card.icon as any} title={card.title} description={card.description} gradient={card.gradient} size={card.size as any} overlay={(card as any).overlay} />
                )}
              </FramerWrapper>
            ))}
          </Masonry>
        </div>
      </div>
    </div>
  );
};

export default morePage;
