"use client";
import Link from "next/link";
import { Clock } from "lucide-react";
import { useRecentlyUsed } from "@/hooks/useRecentlyUsed";
import { portfolioConfig } from "@/config/portfolio.config";

const CATEGORY_LABELS: Record<string, string> = {
  css: "CSS", color: "Color", "dev-utilities": "Dev Utils", "text-content": "Text",
  converters: "Converters", ai: "AI", seo: "SEO", security: "Security",
  image: "Image", "code-tools": "Code", typography: "Type", math: "Math",
  productivity: "Prod", fun: "Fun",
};

const CATEGORY_COLORS: Record<string, string> = {
  css: "bg-sky-500/10 text-sky-500", color: "bg-violet-500/10 text-violet-500",
  "dev-utilities": "bg-emerald-500/10 text-emerald-500", "text-content": "bg-amber-500/10 text-amber-500",
  converters: "bg-cyan-500/10 text-cyan-500", ai: "bg-purple-500/10 text-purple-500",
  seo: "bg-teal-500/10 text-teal-500", security: "bg-red-500/10 text-red-500",
  image: "bg-pink-500/10 text-pink-500", "code-tools": "bg-indigo-500/10 text-indigo-500",
  typography: "bg-fuchsia-500/10 text-fuchsia-500", math: "bg-lime-500/10 text-lime-500",
  productivity: "bg-sky-400/10 text-sky-400", fun: "bg-rose-500/10 text-rose-500",
};

export default function RecentlyUsed() {
  const { recent } = useRecentlyUsed();

  const tools = recent
    .filter((r) => r.type === "tool")
    .map((r) => ({
      ...r,
      tool: portfolioConfig.devTools.find((t) => t.id === r.id),
    }))
    .filter((r) => r.tool);

  if (tools.length === 0) return null;

  const visible = tools.slice(0, 4);
  const remaining = tools.length - visible.length;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-xs font-poppins font-medium text-muted-foreground uppercase tracking-wider">Recently Used</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {visible.map(({ tool, id }) => {
          if (!tool) return null;
          const colorClass = CATEGORY_COLORS[tool.category] || "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))]";
          return (
            <Link
              key={id}
              href={tool.link}
              className="shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card hover:border-[hsl(var(--primary-sky))]/30 transition-all"
            >
              <span className={`text-[9px] font-poppins font-medium uppercase px-1.5 py-0.5 rounded ${colorClass}`}>
                {CATEGORY_LABELS[tool.category] || tool.category}
              </span>
              <span className="text-xs font-poppins text-foreground whitespace-nowrap">{tool.title}</span>
            </Link>
          );
        })}
        {remaining > 0 && (
          <span className="shrink-0 flex items-center px-3 py-2 rounded-lg border border-border bg-secondary text-xs font-poppins font-medium text-muted-foreground">
            +{remaining}
          </span>
        )}
      </div>
    </div>
  );
}
