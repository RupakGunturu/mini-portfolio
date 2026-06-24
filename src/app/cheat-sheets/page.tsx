"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowLeft, Search, X } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { cheatSheets } from "@/config/cheat-sheets.config";
import { useState, useMemo } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  css: "bg-sky-500/10 text-sky-500 border-sky-500/20", javascript: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  react: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20", typescript: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  "computer-science": "bg-violet-500/10 text-violet-500 border-violet-500/20", devops: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "version-control": "bg-orange-500/10 text-orange-500 border-orange-500/20", backend: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  python: "bg-lime-500/10 text-lime-500 border-lime-500/20", database: "bg-teal-500/10 text-teal-500 border-teal-500/20",
  security: "bg-red-500/10 text-red-500 border-red-500/20", performance: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  accessibility: "bg-pink-500/10 text-pink-500 border-pink-500/20", productivity: "bg-sky-400/10 text-sky-400 border-sky-400/20",
};

const TOOLS_PER_PAGE = 18;

export default function CheatSheetsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const categories = useMemo(() => Array.from(new Set(cheatSheets.map((c) => c.category))), []);

  const filtered = useMemo(() => {
    let result = cheatSheets;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search]);

  const totalPages = Math.ceil(filtered.length / TOOLS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * TOOLS_PER_PAGE, page * TOOLS_PER_PAGE);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <BookOpen className="h-4 w-4" />
          Cheat Sheets
        </Badge>
        <div className="flex flex-col gap-4">
          <Heading>Cheat Sheets & References.</Heading>
          <FramerWrapper y={0} x={200}>
            <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
              Quick references for every developer.
            </p>
          </FramerWrapper>
        </div>

        {/* Search */}
        <FramerWrapper y={0} delay={0.05} className="w-full">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search cheat sheets..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-xl text-sm font-poppins text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary-sky))]/20 focus:border-[hsl(var(--primary-sky))]/50 transition-all"
            />
            {search && (
              <button onClick={() => { setSearch(""); setPage(1); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </FramerWrapper>

        {/* Results */}
        <div className="w-full border-b border-border pb-4">
          <span className="text-xs text-muted-foreground font-poppins">{filtered.length} cheat sheet{filtered.length !== 1 ? "s" : ""} found</span>
        </div>

        {/* Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginated.map((sheet, i) => {
            const colors = CATEGORY_COLORS[sheet.category] || "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))] border-[hsl(var(--primary-sky))]/20";
            return (
              <FramerWrapper key={sheet.id} y={20} delay={Math.min(i * 0.05, 0.5)}>
                <Link href={`/cheat-sheets/${sheet.id}`} className="block group">
                  <div className="relative w-full h-full overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:border-[hsl(var(--primary-sky))]/30 hover:shadow-lg hover:shadow-[hsl(var(--primary-sky))]/5">
                    <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.01]" />
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[hsl(var(--primary-sky))] via-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10 h-full flex flex-col p-6">
                      <span className={`self-start font-poppins text-[9px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border ${colors}`}>
                        {sheet.category.replace(/-/g, " ")}
                      </span>
                      <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mt-3 mb-2 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
                        {sheet.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">{sheet.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        {sheet.tags.map((tag) => (
                          <span key={tag} className="font-poppins text-[9px] tracking-[0.15em] uppercase border border-border px-3 py-1 rounded-full text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </FramerWrapper>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="w-full text-center py-12"><p className="text-muted-foreground font-poppins">No cheat sheets found.</p></div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="w-full flex items-center justify-center gap-1.5 mt-6">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="hidden sm:flex items-center gap-1.5">
              {pageNumbers.map((p) => (
                <button key={p} onClick={() => setPage(p)} className={`w-9 h-9 flex items-center justify-center rounded-full text-xs font-poppins font-medium transition-all ${page === p ? "bg-[hsl(var(--primary-sky))] text-white border border-[hsl(var(--primary-sky))]" : "border border-border text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>{p}</button>
              ))}
            </div>
            <div className="flex sm:hidden items-center gap-2 px-3">
              <span className="text-sm font-poppins font-medium text-foreground">{page}</span>
              <span className="text-xs text-muted-foreground">of</span>
              <span className="text-sm font-poppins font-medium text-foreground">{totalPages}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
