"use client";
import { useState } from "react";
import FramerWrapper from "./animation/FramerWrapper";
import { ChevronDown, Lightbulb } from "lucide-react";

interface TipCardProps {
  tip: {
    id: string;
    title: string;
    content: string;
    category: string;
    tags: string[];
  };
  num: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Git: "from-orange-400 to-red-400",
  VSCode: "from-blue-400 to-cyan-400",
  JavaScript: "from-yellow-400 to-amber-400",
  Terminal: "from-green-400 to-emerald-400",
  Docker: "from-sky-400 to-blue-400",
};

const TipCard: React.FC<TipCardProps> = ({ tip, num }) => {
  const [expanded, setExpanded] = useState(false);
  const gradient = CATEGORY_COLORS[tip.category] || "from-purple-400 to-pink-400";

  return (
    <FramerWrapper y={20} delay={num * 0.1}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="relative w-full text-left overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5 cursor-pointer"
      >
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient}`} />
        <div className="relative z-10 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
                <Lightbulb className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-rubik font-bold text-base text-foreground">{tip.title}</h3>
                <span className="text-xs text-muted-foreground">{tip.category}</span>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 mt-1 ${expanded ? "rotate-180" : ""}`}
            />
          </div>
          {expanded && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground leading-relaxed font-poppins">{tip.content}</p>
              <div className="flex gap-2 flex-wrap mt-3">
                {tip.tags.map((tag) => (
                  <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </button>
    </FramerWrapper>
  );
};

export default TipCard;
