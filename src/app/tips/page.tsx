"use client";

import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import {
  Lightbulb, ArrowLeft, Search, X, LayoutGrid, List,
  Code2, Zap, GraduationCap, Briefcase, Brain, GitBranch,
  Globe, Shield, Bot, Terminal, Monitor, Target, Building2,
  Smartphone, Palette, Wrench, DollarSign, Sprout, Puzzle,
  ChevronRight, SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import TipCard from "@/components/TipCard";
import { tips as allTips } from "./Tips.config";
import { useState, useMemo, type ComponentType } from "react";

/* ─── Category metadata ──────────────────────────────────────────────────── */

const CATEGORY_META: Record<
  string,
  { icon: ComponentType<{ className?: string }>; label: string; color: string }
> = {
  "Coding Tips":          { icon: Code2,        label: "Coding Tips",      color: "text-blue-500" },
  "🚀 Productivity":      { icon: Zap,          label: "Productivity",     color: "text-yellow-500" },
  "📚 Student Tips":      { icon: GraduationCap,label: "Student Tips",     color: "text-purple-500" },
  "💼 Career Tips":       { icon: Briefcase,    label: "Career Tips",      color: "text-green-500" },
  "🧠 Learning Hacks":    { icon: Brain,        label: "Learning Hacks",   color: "text-pink-500" },
  "🔥 Git & GitHub":      { icon: GitBranch,    label: "Git & GitHub",     color: "text-orange-500" },
  "🌐 Web Development":   { icon: Globe,        label: "Web Dev",          color: "text-cyan-500" },
  "🔒 Cybersecurity":     { icon: Shield,       label: "Cybersecurity",    color: "text-red-500" },
  "🤖 AI Tips":           { icon: Bot,          label: "AI Tips",          color: "text-violet-500" },
  "⚡ VS Code Tips":      { icon: Terminal,     label: "VS Code",          color: "text-blue-400" },
  "🖥️ Windows/Mac/Linux": { icon: Monitor,      label: "OS Tips",          color: "text-slate-400" },
  "🎯 DSA Tips":          { icon: Target,       label: "DSA Tips",         color: "text-rose-500" },
  "🏗️ System Design":    { icon: Building2,    label: "System Design",    color: "text-amber-500" },
  "📱 Mobile Development":{ icon: Smartphone,   label: "Mobile Dev",       color: "text-teal-500" },
  "🎨 UI/UX":             { icon: Palette,      label: "UI / UX",          color: "text-fuchsia-500" },
  "🛠️ Developer Toolbox": { icon: Wrench,       label: "Toolbox",          color: "text-lime-500" },
  "💰 Freelancing":       { icon: DollarSign,   label: "Freelancing",      color: "text-emerald-500" },
  "🌱 Personal Growth":   { icon: Sprout,       label: "Personal Growth",  color: "text-green-400" },
  "🧩 Micro Life Hacks":  { icon: Puzzle,       label: "Life Hacks",       color: "text-indigo-500" },
};

/* ─── Component ──────────────────────────────────────────────────────────── */

const TipsPage = () => {
  const tips = allTips;
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(tips.map((t) => t.category))),
    [tips]
  );

  const filtered = useMemo(() => {
    return tips.filter((t) => {
      const matchCat = activeCategory ? t.category === activeCategory : true;
      const matchSearch = search.trim()
        ? t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())
        : true;
      return matchCat && matchSearch;
    });
  }, [tips, activeCategory, search]);

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    tips.forEach((t) => { map[t.category] = (map[t.category] ?? 0) + 1; });
    return map;
  }, [tips]);

  const activeMeta = activeCategory ? CATEGORY_META[activeCategory] : null;
  const ActiveIcon = activeMeta?.icon;

  const handleCategoryClick = (cat: string | null) => {
    setActiveCategory(cat);
    setMobileSidebarOpen(false);
  };

  /* ─── Sidebar nav shared between desktop + mobile ─── */
  const SidebarNav = () => (
    <nav className="flex flex-col gap-0.5">
      {/* All */}
      <button
        onClick={() => handleCategoryClick(null)}
        className={`group w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all duration-150 ${
          activeCategory === null
            ? "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))]"
            : "text-muted-foreground hover:text-primary hover:bg-muted/60"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`w-1 h-4 rounded-full transition-all ${
              activeCategory === null ? "bg-[hsl(var(--primary-sky))]" : "bg-transparent group-hover:bg-border"
            }`}
          />
          <span className="font-poppins text-sm font-medium">All Tips</span>
        </div>
        <span
          className={`font-poppins text-[11px] font-semibold px-2 py-0.5 rounded-full tabular-nums ${
            activeCategory === null
              ? "bg-[hsl(var(--primary-sky))]/15 text-[hsl(var(--primary-sky))]"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {tips.length}
        </span>
      </button>

      {/* Divider */}
      <div className="my-2 border-t border-border/60" />

      {/* Categories */}
      {categories.map((cat) => {
        const meta = CATEGORY_META[cat];
        const Icon = meta?.icon;
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`group w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all duration-150 ${
              isActive
                ? "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))]"
                : "text-muted-foreground hover:text-primary hover:bg-muted/60"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-1 h-4 rounded-full flex-shrink-0 transition-all ${
                  isActive ? "bg-[hsl(var(--primary-sky))]" : "bg-transparent group-hover:bg-border"
                }`}
              />
              {Icon && (
                <Icon
                  className={`h-3.5 w-3.5 flex-shrink-0 transition-colors ${
                    isActive ? "text-[hsl(var(--primary-sky))]" : `${meta?.color} opacity-70 group-hover:opacity-100`
                  }`}
                />
              )}
              <span className="font-poppins text-sm font-medium truncate">
                {meta?.label ?? cat}
              </span>
            </div>
            <span
              className={`font-poppins text-[11px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 tabular-nums ${
                isActive
                  ? "bg-[hsl(var(--primary-sky))]/15 text-[hsl(var(--primary-sky))]"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {countByCategory[cat]}
            </span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-12 max-lg:px-8 max-md:px-4 max-sm:pt-20">

      {/* ── Back link ── */}
      <Link
        href="/more"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to More
      </Link>

      {/* ── Page header ── */}
      <FramerWrapper y={-20} className="mb-8">
        <div className="flex flex-col gap-3">
          <Badge variant="secondary" className="gap-1.5 py-1 w-fit">
            <Lightbulb className="h-4 w-4" />
            Tips & Lifehacks
          </Badge>
          <Heading>Tips & Lifehacks.</Heading>
          <p className="font-poppins text-lg text-muted-foreground max-w-2xl max-sm:text-base">
            A curated reference of productivity tips, dev tricks, career moves, and useful shortcuts — all in one place.
          </p>
        </div>
      </FramerWrapper>

      {/* ── Stats strip ── */}
      <FramerWrapper y={0} delay={0.05} className="mb-8">
        <div className="grid grid-cols-3 sm:grid-cols-3 divide-x divide-border border border-border rounded-xl overflow-hidden bg-muted/20">
          {[
            { label: "Total Tips",  value: tips.length },
            { label: "Categories",  value: categories.length },
            { label: "Showing",     value: filtered.length },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center py-4 px-6 gap-0.5">
              <span className="font-poppins text-3xl font-bold text-[hsl(var(--primary-sky))] tabular-nums leading-none">
                {value}
              </span>
              <span className="font-poppins text-xs text-muted-foreground mt-1 tracking-wide uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </FramerWrapper>

      {/* ── Two-column layout ── */}
      <div className="flex gap-8 items-start">

        {/* ─── LEFT SIDEBAR — desktop ────────────────────────────────────── */}
        <aside className="w-60 flex-shrink-0 sticky top-6 hidden lg:flex flex-col gap-4">
          <div className="border border-border rounded-xl overflow-hidden bg-background/60 backdrop-blur-sm">
            {/* Sidebar header */}
            <div className="px-4 py-3 border-b border-border bg-muted/30">
              <p className="font-poppins text-[11px] font-semibold text-muted-foreground tracking-widest uppercase">
                Categories
              </p>
            </div>
            {/* Nav */}
            <div className="p-2">
              <SidebarNav />
            </div>
          </div>
        </aside>

        {/* ─── MAIN CONTENT ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0 flex flex-col gap-5">

          {/* Content toolbar */}
          <FramerWrapper y={0} delay={0.08} className="w-full">
            <div className="flex items-center gap-3 flex-wrap">

              {/* Mobile: open sidebar button */}
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 font-poppins text-xs px-3 py-2 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-[hsl(var(--primary-sky))]/40 transition-all"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {activeCategory ? (CATEGORY_META[activeCategory]?.label ?? activeCategory) : "All Categories"}
              </button>

              {/* Search */}
              <div className="relative flex-1 min-w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tips..."
                  className="w-full font-poppins text-sm pl-9 pr-9 py-2 rounded-lg border border-border bg-background text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[hsl(var(--primary-sky))]/40 focus:border-[hsl(var(--primary-sky))]/60 transition-all"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* View toggle */}
              <div className="flex items-center border border-border rounded-lg overflow-hidden flex-shrink-0">
                <button
                  onClick={() => setView("grid")}
                  title="Grid view"
                  className={`p-2 transition-colors ${
                    view === "grid"
                      ? "bg-[hsl(var(--primary-sky))] text-white"
                      : "text-muted-foreground hover:text-primary hover:bg-muted/60"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  title="List view"
                  className={`p-2 transition-colors ${
                    view === "list"
                      ? "bg-[hsl(var(--primary-sky))] text-white"
                      : "text-muted-foreground hover:text-primary hover:bg-muted/60"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </FramerWrapper>

          {/* Active context bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Breadcrumb */}
              <span className="font-poppins text-xs text-muted-foreground flex items-center gap-1.5">
                Tips
                {activeCategory && (
                  <>
                    <ChevronRight className="h-3 w-3" />
                    {ActiveIcon && <ActiveIcon className={`h-3.5 w-3.5 ${activeMeta?.color}`} />}
                    <span className="text-primary font-medium">
                      {activeMeta?.label ?? activeCategory}
                    </span>
                  </>
                )}
              </span>

              {/* Active filter chips */}
              {search && (
                <span className="font-poppins text-xs flex items-center gap-1 px-2 py-0.5 rounded-full bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))] border border-[hsl(var(--primary-sky))]/20">
                  &ldquo;{search}&rdquo;
                  <button onClick={() => setSearch("")} className="hover:opacity-70 transition-opacity">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>

            <span className="font-poppins text-xs text-muted-foreground tabular-nums">
              {filtered.length} {filtered.length === 1 ? "tip" : "tips"}
            </span>
          </div>

          {/* Tips grid / list / empty */}
          {filtered.length > 0 ? (
            <div
              className={
                view === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                  : "flex flex-col gap-3"
              }
            >
              {filtered.map((tip, i) => (
                <TipCard key={tip.id} tip={tip} num={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-28 gap-4 border border-dashed border-border rounded-xl">
              <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center">
                <Search className="h-5 w-5 text-muted-foreground/50" />
              </div>
              <div className="flex flex-col items-center gap-1">
                <p className="font-poppins text-sm font-medium text-primary">No tips found</p>
                <p className="font-poppins text-xs text-muted-foreground">
                  No results for{" "}
                  <span className="text-primary font-medium">&ldquo;{search}&rdquo;</span>
                </p>
              </div>
              <button
                onClick={() => { setSearch(""); setActiveCategory(null); }}
                className="font-poppins text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-[hsl(var(--primary-sky))] hover:border-[hsl(var(--primary-sky))]/40 transition-all"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile sidebar drawer ────────────────────────────────────────── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-background border-r border-border flex flex-col shadow-2xl">
            {/* Drawer header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <p className="font-poppins text-sm font-semibold text-primary">Categories</p>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* Nav */}
            <div className="flex-1 overflow-y-auto p-3">
              <SidebarNav />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TipsPage;