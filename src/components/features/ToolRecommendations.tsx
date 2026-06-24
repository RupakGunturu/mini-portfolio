"use client";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const CATEGORY_COLORS: Record<string, string> = {
  css: "bg-sky-500/10 text-sky-500 border-sky-500/20", color: "bg-violet-500/10 text-violet-500 border-violet-500/20",
  "dev-utilities": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20", "text-content": "bg-amber-500/10 text-amber-500 border-amber-500/20",
  converters: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20", ai: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  seo: "bg-teal-500/10 text-teal-500 border-teal-500/20", security: "bg-red-500/10 text-red-500 border-red-500/20",
  image: "bg-pink-500/10 text-pink-500 border-pink-500/20", "code-tools": "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  typography: "bg-fuchsia-500/10 text-fuchsia-500 border-fuchsia-500/20", math: "bg-lime-500/10 text-lime-500 border-lime-500/20",
  productivity: "bg-sky-400/10 text-sky-400 border-sky-400/20", fun: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

interface ToolRecommendationsProps {
  currentId: string;
  currentCategory: string;
}

export default function ToolRecommendations({ currentId, currentCategory }: ToolRecommendationsProps) {
  const related = portfolioConfig.devTools
    .filter((t) => t.category === currentCategory && t.id !== currentId)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <div className="w-full mt-6">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs font-poppins font-medium text-muted-foreground uppercase tracking-wider">Related Tools</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {related.map((tool) => {
          const colorClass = CATEGORY_COLORS[tool.category] || "";
          return (
            <Link
              key={tool.id}
              href={tool.link}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-card hover:border-[hsl(var(--primary-sky))]/30 transition-all"
            >
              <span className={`text-[9px] font-poppins font-medium uppercase px-1.5 py-0.5 rounded border ${colorClass}`}>
                {tool.category}
              </span>
              <span className="text-xs font-poppins text-foreground truncate">{tool.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
