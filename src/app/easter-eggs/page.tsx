"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Egg, ArrowLeft, Keyboard, Mouse, Clock, Eye, Music } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { easterEggs } from "@/config/easter-eggs.config";
import { useState } from "react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  keyboard: <Keyboard className="w-3.5 h-3.5" />,
  mouse: <Mouse className="w-3.5 h-3.5" />,
  time: <Clock className="w-3.5 h-3.5" />,
  hidden: <Eye className="w-3.5 h-3.5" />,
  audio: <Music className="w-3.5 h-3.5" />,
};

const CATEGORY_COLORS: Record<string, string> = {
  keyboard: "bg-sky-500/10 text-sky-500 border-sky-500/20",
  mouse: "bg-violet-500/10 text-violet-500 border-violet-500/20",
  time: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  hidden: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  audio: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

const EasterEggsPage = () => {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(easterEggs.map((e) => e.category)));
  const filtered = activeCategory ? easterEggs.filter((e) => e.category === activeCategory) : easterEggs;

  const toggleReveal = (id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Egg className="h-4 w-4" />
          Easter Eggs
        </Badge>
        <div className="flex flex-col gap-4">
          <Heading>Hidden Surprises.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              {easterEggs.length} secrets hidden in this portfolio. Can you find them all?
            </p>
          </FramerWrapper>
        </div>

        {/* Category Tabs */}
        <FramerWrapper y={0} delay={0.1} className="w-full">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <button
              onClick={() => setActiveCategory(null)}
              className={`shrink-0 font-poppins text-xs px-4 py-2 rounded-full border transition-all ${
                activeCategory === null
                  ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                  : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50 hover:text-foreground"
              }`}
            >
              All ({easterEggs.length})
            </button>
            {categories.map((cat) => {
              const color = CATEGORY_COLORS[cat] || "";
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  className={`shrink-0 font-poppins text-xs px-4 py-2 rounded-full border transition-all flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? color.replace("/10", "/20").replace("border-", "border-")
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {CATEGORY_ICONS[cat]}
                  {cat}
                </button>
              );
            })}
          </div>
        </FramerWrapper>

        {/* Eggs Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {filtered.map((egg, i) => {
            const isRevealed = revealed.has(egg.id);
            const color = CATEGORY_COLORS[egg.category] || "";
            return (
              <FramerWrapper key={egg.id} y={20} delay={Math.min(i * 0.05, 0.5)}>
                <button
                  onClick={() => toggleReveal(egg.id)}
                  className="w-full text-left block group"
                >
                  <div className="relative w-full overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                    <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(var(--primary-sky))] via-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[9px] font-poppins font-medium uppercase ${color}`}>
                          {CATEGORY_ICONS[egg.category]}
                          {egg.category}
                        </span>
                      </div>
                      <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-2 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                        {egg.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{egg.description}</p>
                      <div className="min-h-[40px]">
                        {isRevealed ? (
                          <div className="p-3 bg-[hsl(var(--primary-sky))]/5 border border-[hsl(var(--primary-sky))]/20 rounded-lg">
                            <p className="font-mono text-xs text-[hsl(var(--primary-sky))]">{egg.trigger}</p>
                            {egg.hint && <p className="text-[10px] text-muted-foreground mt-1 italic">{egg.hint}</p>}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground/50 font-poppins">Click to reveal trigger</span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </FramerWrapper>
            );
          })}
        </div>

        {/* Progress */}
        <div className="w-full mt-6 p-4 rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-poppins font-medium text-muted-foreground uppercase tracking-wider">Discovery Progress</span>
            <span className="text-xs font-poppins font-medium text-[hsl(var(--primary-sky))]">
              {revealed.size} / {easterEggs.length}
            </span>
          </div>
          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[hsl(var(--primary-sky))] to-emerald-400 transition-all duration-500 rounded-full"
              style={{ width: `${(revealed.size / easterEggs.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EasterEggsPage;
