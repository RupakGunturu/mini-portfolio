"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import TipCard from "@/components/TipCard";
import { portfolioConfig } from "@/config/portfolio.config";
import { useState } from "react";

const TipsPage = () => {
  const tips = portfolioConfig.tips;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(tips.map((t) => t.category)));
  const filtered = activeCategory ? tips.filter((t) => t.category === activeCategory) : tips;

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Lightbulb className="h-4 w-4" />
          Tips & Lifehacks
        </Badge>
        <div className="flex flex-col gap-4">
          <Heading>Tips & Lifehacks.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Productivity tips, dev tricks, and useful shortcuts to level up your workflow.
            </p>
          </FramerWrapper>
        </div>

        <FramerWrapper y={0} delay={0.1}>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveCategory(null)}
              className={`font-poppins text-xs px-3 py-1.5 rounded-full border transition-all ${
                activeCategory === null
                  ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                  : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={`font-poppins text-xs px-3 py-1.5 rounded-full border transition-all ${
                  activeCategory === cat
                    ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                    : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FramerWrapper>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {filtered.map((tip, i) => (
            <TipCard key={tip.id} tip={tip} num={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TipsPage;
