"use client";
import { ArrowLeft, Lock, Wrench } from "lucide-react";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio.config";
import { notFound } from "next/navigation";
import { getToolComponent } from "@/components/tools/registry";
import { Suspense, useEffect } from "react";
import FavoriteButton from "@/components/features/FavoriteButton";
import ToolRecommendations from "@/components/features/ToolRecommendations";
import { useRecentlyUsed } from "@/hooks/useRecentlyUsed";

function ToolFallback() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div
        className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: "hsl(var(--primary-sky)) transparent hsl(var(--primary-sky)) hsl(var(--primary-sky))" }}
      />
      <p className="font-poppins text-xs tracking-widest uppercase text-muted-foreground">
        Loading tool…
      </p>
    </div>
  );
}

export default function ToolPageClient({ id }: { id: string }) {
  const tool = portfolioConfig.devTools.find((t) => t.id === id);
  const { track } = useRecentlyUsed();

  useEffect(() => {
    if (tool) track(tool.id, "tool");
  }, [tool, track]);

  if (!tool) notFound();

  const ToolComponent = getToolComponent(id);

  return (
    <div className="min-h-dvh flex flex-col bg-background">

      {/* ── Top navigation bar ── */}
      <header
        className="sticky top-0 z-50 w-full border-b border-border backdrop-blur-md"
        style={{ backgroundColor: "hsl(var(--background) / 0.85)" }}
      >
        <div className="max-w-5xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          {/* Back link */}
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 font-poppins text-xs font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span
              className="flex items-center justify-center w-7 h-7 rounded-lg border border-border bg-secondary group-hover:border-[hsl(var(--primary-sky))]/50 group-hover:bg-[hsl(var(--primary-sky))]/10 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </span>
            <span className="hidden sm:inline">Back to Tools</span>
          </Link>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-poppins text-[11px] text-muted-foreground/60 tracking-wider">
            <span className="uppercase">Tools</span>
            <span className="text-muted-foreground/30">/</span>
            <span
              className="uppercase font-medium truncate max-w-[140px] sm:max-w-none"
              style={{ color: "hsl(var(--primary-sky))" }}
            >
              {tool.title}
            </span>
          </div>

          {/* Favorite button */}
          <FavoriteButton id={tool.id} type="tool" size="md" />
        </div>
      </header>

      {/* ── Page content ── */}
      <main className="flex-1 flex flex-col items-center px-4 md:px-8 py-10 md:py-14">
        <div className="w-full max-w-5xl">

          {/* ── Tool header block ── */}
          <div className="mb-10 md:mb-14">

            {/* Eyebrow row */}
            <div className="flex items-center gap-2.5 mb-5">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-poppins text-[10px] font-semibold tracking-[0.14em] uppercase"
                style={{
                  background: "hsl(var(--primary-sky) / 0.12)",
                  color: "hsl(var(--primary-sky))",
                }}
              >
                <Wrench className="w-3 h-3" />
                {tool.category.replace(/-/g, " ")}
              </span>
              <span className="font-poppins text-[10px] tracking-widest text-muted-foreground/50 uppercase">
                {tool.tags[0]}
              </span>
            </div>

            {/* Title block */}
            <div className="relative pl-5 md:pl-6 mb-6">
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
                style={{
                  background: "linear-gradient(to bottom, hsl(var(--primary-sky)), hsl(var(--primary-sky) / 0.2))",
                  boxShadow: "0 0 12px -2px hsl(var(--primary-sky) / 0.5)",
                }}
              />
              <h1 className="font-poppins font-bold text-foreground text-2xl sm:text-3xl md:text-5xl leading-tight mb-3">
                {tool.title}
              </h1>
              <p className="font-poppins text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">
                {tool.description}
              </p>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-poppins text-[10px] font-medium tracking-[0.13em] uppercase px-3 py-1 rounded-md border border-border text-muted-foreground transition-colors hover:border-[hsl(var(--primary-sky))]/40 hover:text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Divider */}
            <div className="relative h-px">
              <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--primary-sky))] via-[hsl(var(--primary-sky))]/30 to-transparent" />
              <div
                className="absolute inset-0 blur-sm"
                style={{
                  background: "linear-gradient(to right, hsl(var(--primary-sky) / 0.5), transparent)",
                }}
              />
            </div>
          </div>

          {/* ── Tool canvas ── */}
          {ToolComponent ? (
            <div className="w-full">

              {/* Tool content wrapper */}
              <div
                className="w-full rounded-2xl border border-border overflow-hidden mb-10"
                style={{ background: "hsl(var(--card))" }}
              >
                {/* Canvas top strip */}
                <div
                  className="flex items-center gap-2 px-5 py-3 border-b border-border"
                  style={{ background: "hsl(var(--secondary) / 0.5)" }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span
                    className="ml-auto font-poppins text-[10px] tracking-widest uppercase"
                    style={{ color: "hsl(var(--primary-sky) / 0.7)" }}
                  >
                    {tool.title}
                  </span>
                </div>

                {/* Tool component area */}
                <div className="p-4 md:p-6">
                  <Suspense fallback={<ToolFallback />}>
                    <ToolComponent />
                  </Suspense>
                </div>
              </div>

              <ToolRecommendations currentId={tool.id} currentCategory={tool.category} />
            </div>
          ) : (
            /* ── Coming soon state ── */
            <div className="w-full max-w-md mx-auto">
              <div
                className="rounded-2xl border border-border p-10 md:p-14 text-center"
                style={{ background: "hsl(var(--card))" }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{
                    background: "linear-gradient(135deg, hsl(38 92% 50% / 0.15), hsl(30 95% 55% / 0.08))",
                    border: "1px solid hsl(38 92% 50% / 0.2)",
                  }}
                >
                  <Lock className="w-7 h-7" style={{ color: "hsl(38 92% 55%)" }} />
                </div>

                {/* Label */}
                <span
                  className="font-poppins text-[10px] tracking-[0.18em] uppercase font-semibold block mb-3"
                  style={{ color: "hsl(38 92% 55%)" }}
                >
                  Under Construction
                </span>

                <h2 className="font-poppins font-bold text-foreground text-xl mb-2">
                  Coming Soon
                </h2>
                <p className="font-poppins text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs mx-auto">
                  This tool is still being built. Check back soon — it'll be worth the wait.
                </p>

                {/* Divider */}
                <div className="h-px bg-border mb-8" />

                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-poppins text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ background: "hsl(var(--primary-sky))" }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Browse Tools
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
