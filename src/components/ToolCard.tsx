import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";
import { ArrowUpRight, Flame } from "lucide-react";
import FavoriteButton from "./features/FavoriteButton";
import ShareButton from "./features/ShareButton";

const CATEGORY_LABELS: Record<string, string> = {
  css: "CSS", color: "Color", "dev-utilities": "Dev Utilities", "text-content": "Text & Content",
  converters: "Converters", ai: "AI", seo: "SEO", security: "Security",
  image: "Image", "code-tools": "Code", typography: "Typography", math: "Math",
  productivity: "Productivity", fun: "Fun",
};

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  css:            { bg: "bg-sky-500/10", text: "text-sky-500", border: "border-sky-500/20" },
  color:          { bg: "bg-violet-500/10", text: "text-violet-500", border: "border-violet-500/20" },
  "dev-utilities":{ bg: "bg-emerald-500/10", text: "text-emerald-500", border: "border-emerald-500/20" },
  "text-content": { bg: "bg-amber-500/10", text: "text-amber-500", border: "border-amber-500/20" },
  converters:     { bg: "bg-cyan-500/10", text: "text-cyan-500", border: "border-cyan-500/20" },
  ai:             { bg: "bg-purple-500/10", text: "text-purple-500", border: "border-purple-500/20" },
  seo:            { bg: "bg-teal-500/10", text: "text-teal-500", border: "border-teal-500/20" },
  security:       { bg: "bg-red-500/10", text: "text-red-500", border: "border-red-500/20" },
  image:          { bg: "bg-pink-500/10", text: "text-pink-500", border: "border-pink-500/20" },
  "code-tools":   { bg: "bg-indigo-500/10", text: "text-indigo-500", border: "border-indigo-500/20" },
  typography:     { bg: "bg-fuchsia-500/10", text: "text-fuchsia-500", border: "border-fuchsia-500/20" },
  math:           { bg: "bg-lime-500/10", text: "text-lime-500", border: "border-lime-500/20" },
  productivity:   { bg: "bg-sky-400/10", text: "text-sky-400", border: "border-sky-400/20" },
  fun:            { bg: "bg-rose-500/10", text: "text-rose-500", border: "border-rose-500/20" },
};

interface ToolCardProps {
  tool: {
    id: string;
    title: string;
    description: string;
    link: string;
    tags: string[];
    isBuilt: boolean;
    category: string;
    popular?: boolean;
  };
  num: number;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, num }) => {
  const isExternal = tool.link.startsWith("http");

  return (
    <FramerWrapper y={20}       delay={Math.min(num * 0.05, 0.5)}>
      <Link
        href={tool.link}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="block group"
      >
        <div className="relative w-full h-full overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
          <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(var(--primary-sky))] via-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4 flex items-center gap-1 z-10">
            <FavoriteButton id={tool.id} type="tool" />
            <ShareButton url={tool.link} title={tool.title} />
          </div>
          <span className="absolute top-14 right-4 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
            <ArrowUpRight className="w-4 h-4" />
          </span>
          <div className="relative z-10 h-full flex flex-col p-6">
            <div className="flex items-center gap-2 mb-3">
              {(() => {
                const colors = CATEGORY_COLORS[tool.category] || { bg: "bg-[hsl(var(--primary-sky))]/10", text: "text-[hsl(var(--primary-sky))]", border: "border-[hsl(var(--primary-sky))]/20" };
                return (
                  <span className={`self-start font-poppins text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}>
                    {CATEGORY_LABELS[tool.category] || tool.category}
                  </span>
                );
              })()}
              {tool.popular && (
                <span className="font-poppins text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/20 flex items-center gap-1">
                  <Flame className="w-2.5 h-2.5" />
                  Popular
                </span>
              )}
            </div>
            <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-2 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
              {tool.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
              {tool.description}
            </p>
            <div className="flex gap-2 flex-wrap">
              {tool.tags.map((tag) => (
                <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </FramerWrapper>
  );
};

export default ToolCard;
