"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Wrench, ArrowLeft, Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import ToolCard from "@/components/ToolCard";
import { portfolioConfig } from "@/config/portfolio.config";
import { useState, useMemo, useRef, useEffect } from "react";
import RecentlyUsed from "@/components/features/RecentlyUsed";
import { useFavorites } from "@/hooks/useFavorites";
import { Heart, Clock, LayoutGrid } from "lucide-react";

const TOOLS_PER_PAGE = 18;

const CATEGORY_LABELS: Record<string, string> = {
  css: "CSS",
  color: "Color",
  "dev-utilities": "Dev Utilities",
  "text-content": "Text & Content",
  converters: "Converters",
  ai: "AI-Powered",
  seo: "SEO & Meta",
  security: "Security",
  image: "Image & Media",
  "code-tools": "Code Tools",
  typography: "Typography",
  math: "Math",
  productivity: "Productivity",
  fun: "Fun & Misc",
};

const CATEGORY_COLORS: Record<string, { active: string; idle: string; hover: string }> = {
  css:            { active: "bg-sky-500 text-white border-sky-500", idle: "border-border text-muted-foreground", hover: "hover:border-sky-500/50 hover:text-foreground" },
  color:          { active: "bg-violet-500 text-white border-violet-500", idle: "border-border text-muted-foreground", hover: "hover:border-violet-500/50 hover:text-foreground" },
  "dev-utilities":{ active: "bg-emerald-500 text-white border-emerald-500", idle: "border-border text-muted-foreground", hover: "hover:border-emerald-500/50 hover:text-foreground" },
  "text-content": { active: "bg-amber-500 text-white border-amber-500", idle: "border-border text-muted-foreground", hover: "hover:border-amber-500/50 hover:text-foreground" },
  converters:     { active: "bg-cyan-500 text-white border-cyan-500", idle: "border-border text-muted-foreground", hover: "hover:border-cyan-500/50 hover:text-foreground" },
  ai:             { active: "bg-purple-500 text-white border-purple-500", idle: "border-border text-muted-foreground", hover: "hover:border-purple-500/50 hover:text-foreground" },
  seo:            { active: "bg-teal-500 text-white border-teal-500", idle: "border-border text-muted-foreground", hover: "hover:border-teal-500/50 hover:text-foreground" },
  security:       { active: "bg-red-500 text-white border-red-500", idle: "border-border text-muted-foreground", hover: "hover:border-red-500/50 hover:text-foreground" },
  image:          { active: "bg-pink-500 text-white border-pink-500", idle: "border-border text-muted-foreground", hover: "hover:border-pink-500/50 hover:text-foreground" },
  "code-tools":   { active: "bg-indigo-500 text-white border-indigo-500", idle: "border-border text-muted-foreground", hover: "hover:border-indigo-500/50 hover:text-foreground" },
  typography:     { active: "bg-fuchsia-500 text-white border-fuchsia-500", idle: "border-border text-muted-foreground", hover: "hover:border-fuchsia-500/50 hover:text-foreground" },
  math:           { active: "bg-lime-500 text-white border-lime-500", idle: "border-border text-muted-foreground", hover: "hover:border-lime-500/50 hover:text-foreground" },
  productivity:   { active: "bg-sky-400 text-white border-sky-400", idle: "border-border text-muted-foreground", hover: "hover:border-sky-400/50 hover:text-foreground" },
  fun:            { active: "bg-rose-500 text-white border-rose-500", idle: "border-border text-muted-foreground", hover: "hover:border-rose-500/50 hover:text-foreground" },
};

const ToolsPage = () => {
  const tools = portfolioConfig.devTools;
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"all" | "favorites" | "recent">("all");
  const filterRef = useRef<HTMLDivElement>(null);
  const { favorites, loaded: favLoaded } = useFavorites();

  const categories = useMemo(() => {
    const cats = Array.from(new Set(tools.map((t) => t.category)));
    return cats.sort((a, b) => (CATEGORY_LABELS[a] || a).localeCompare(CATEGORY_LABELS[b] || b));
  }, [tools]);

  const filtered = useMemo(() => {
    let result = tools;
    if (viewMode === "favorites" && favLoaded) {
      const favIds = favorites.filter((f) => f.type === "tool").map((f) => f.id);
      result = result.filter((t) => favIds.includes(t.id));
    }
    if (activeCategory) result = result.filter((t) => t.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    result.sort((a, b) => {
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return 0;
    });
    return result;
  }, [tools, activeCategory, search, viewMode, favorites, favLoaded]);

  const totalPages = Math.ceil(filtered.length / TOOLS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * TOOLS_PER_PAGE, page * TOOLS_PER_PAGE);

  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, i) => i + 1), [totalPages]);

  const handleCategoryChange = (cat: string | null) => {
    setActiveCategory(cat);
    setPage(1);
    setFilterOpen(false);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const categoryCount = useMemo(() => {
    const counts: Record<string, number> = {};
    tools.forEach((t) => { counts[t.category] = (counts[t.category] || 0) + 1; });
    return counts;
  }, [tools]);

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Wrench className="h-4 w-4" />
          Developer Tools
        </Badge>
        <div className="flex flex-col gap-4">
          <Heading>Developer Tools.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Built for productivity. Designed for developers.
            </p>
          </FramerWrapper>
        </div>

        {/* View Mode Tabs */}
        <FramerWrapper y={0} delay={0.03} className="w-full">
          <div className="flex gap-2">
            {[
              { mode: "all" as const, label: "All Tools", icon: LayoutGrid, count: tools.length },
              { mode: "favorites" as const, label: "Favorites", icon: Heart, count: favorites.filter((f) => f.type === "tool").length },
            ].map(({ mode, label, icon: Icon, count }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-poppins font-medium transition-all border ${
                  viewMode === mode
                    ? "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))] border-[hsl(var(--primary-sky))]/30"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-[hsl(var(--primary-sky))]/20"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
                <span className="text-[10px] opacity-60">({count})</span>
              </button>
            ))}
          </div>
        </FramerWrapper>

        {/* Search + Filter Bar */}
        <FramerWrapper y={0} delay={0.05} className="w-full">
          <div className="flex gap-3 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tools..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-xl text-sm font-poppins text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary-sky))]/20 focus:border-[hsl(var(--primary-sky))]/50 transition-all"
              />
              {search && (
                <button
                  onClick={() => handleSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="relative" ref={filterRef}>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-poppins transition-all ${
                  activeCategory
                    ? `${CATEGORY_COLORS[activeCategory]?.active || "bg-[hsl(var(--primary-sky))]/10 border-[hsl(var(--primary-sky))]/30 text-[hsl(var(--primary-sky))]"}`
                    : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-[hsl(var(--primary-sky))]/30"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="max-sm:hidden">
                  {activeCategory ? CATEGORY_LABELS[activeCategory] || activeCategory : "Filter"}
                </span>
                {activeCategory && (
                  <X
                    className="w-3.5 h-3.5 ml-0.5 hover:text-foreground transition-colors"
                    onClick={(e) => { e.stopPropagation(); handleCategoryChange(null); }}
                  />
                )}
              </button>
              {filterOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden">
                  <div className="p-3 border-b border-border">
                    <span className="text-xs font-poppins font-medium text-muted-foreground uppercase tracking-wider">Categories</span>
                  </div>
                  <div className="p-2 max-h-[320px] overflow-y-auto">
                    <button
                      onClick={() => handleCategoryChange(null)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-poppins transition-colors ${
                        activeCategory === null
                          ? "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))]"
                          : "text-foreground hover:bg-secondary"
                      }`}
                    >
                      <span>All Categories</span>
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{tools.length}</span>
                    </button>
                    {categories.map((cat) => {
                      const c = CATEGORY_COLORS[cat] || { active: "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))]", idle: "text-foreground hover:bg-secondary" };
                      return (
                        <button
                          key={cat}
                          onClick={() => handleCategoryChange(activeCategory === cat ? null : cat)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-poppins transition-colors ${
                            activeCategory === cat ? c.active : c.idle
                          }`}
                        >
                          <span>{CATEGORY_LABELS[cat] || cat}</span>
                          <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{categoryCount[cat]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </FramerWrapper>

        {/* Scrollable Category Pills */}
        <FramerWrapper y={0} delay={0.1} className="w-full">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <button
              onClick={() => handleCategoryChange(null)}
              className={`shrink-0 font-poppins text-xs px-4 py-2 rounded-full border transition-all ${
                activeCategory === null
                  ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]"
                  : "border-border text-muted-foreground hover:border-[hsl(var(--primary-sky))]/50 hover:text-foreground"
              }`}
            >
              All ({tools.length})
            </button>
            {categories.map((cat) => {
              const c = CATEGORY_COLORS[cat] || { active: "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]", idle: "border-border text-muted-foreground", hover: "hover:border-[hsl(var(--primary-sky))]/50 hover:text-foreground" };
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(activeCategory === cat ? null : cat)}
                  className={`shrink-0 font-poppins text-xs px-4 py-2 rounded-full border transition-all ${
                    activeCategory === cat ? c.active : `${c.idle} ${c.hover}`
                  }`}
                >
                  {CATEGORY_LABELS[cat] || cat}
                </button>
              );
            })}
          </div>
        </FramerWrapper>

        {/* Results count */}
        <div className="w-full border-b border-border pb-4">
          <span className="text-xs text-muted-foreground font-poppins">
            {filtered.length} tool{filtered.length !== 1 ? "s" : ""} found — Popular tools shown first
          </span>
        </div>

        {/* Tools Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginated.map((tool, i) => (
            <ToolCard key={tool.id} tool={tool} num={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="w-full text-center py-12">
            <p className="text-muted-foreground font-poppins">No tools found matching your search.</p>
          </div>
        )}

        {/* Recently Used */}
        {viewMode === "all" && <RecentlyUsed />}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="w-full flex items-center justify-center gap-1.5 mt-6">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {/* Desktop: show all page numbers */}
            <div className="hidden sm:flex items-center gap-1.5">
              {pageNumbers.map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 flex items-center justify-center rounded-full text-xs font-poppins font-medium transition-all ${
                    page === p
                      ? "bg-[hsl(var(--primary-sky))] text-white border border-[hsl(var(--primary-sky))]"
                      : "border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {/* Mobile: compact page indicator */}
            <div className="flex sm:hidden items-center gap-2 px-3">
              <span className="text-sm font-poppins font-medium text-foreground">{page}</span>
              <span className="text-xs text-muted-foreground">of</span>
              <span className="text-sm font-poppins font-medium text-foreground">{totalPages}</span>
            </div>
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolsPage;
