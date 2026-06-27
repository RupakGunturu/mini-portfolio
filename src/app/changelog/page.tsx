"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { History, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

// ─── Types ───────────────────────────────────────────────────────────────────
type ChangeType = "new" | "improved" | "fixed" | "removed";

interface ChangeGroup {
  type: ChangeType;
  items: string[];
}

interface Release {
  version: string;
  date: string;
  isLatest?: boolean;
  changes: ChangeGroup[];
}

// ─── Data ────────────────────────────────────────────────────────────────────
const releases: Release[] = [
  {
    version: "v1.3.0",
    date: "June 2026",
    isLatest: true,
    changes: [
      {
        type: "new",
        items: [
          "Dev Vocabulary — A-Z glossary of developer terms, one sentence each",
          "Behind the Error — HTTP status codes decoded and categorized",
          "Concept in 60s — Quick explainers starting with debouncing vs throttling",
          "Challenge of the Week — Weekly coding challenge with solutions",
          "Collab Corner — PR etiquette, Git workflows, and team collaboration tips",
          "Code Roast — Bad code patterns reviewed with honest roasts and fixes",
          "Batch 3 cards: CSS Magic, React Deep Dive, API Explorer, Dev Design, CLI Power, Side Project",
        ],
      },
      {
        type: "improved",
        items: [
          "More page now has 18 content cards across 3 batches",
          "Navigation flow improved between content pages",
        ],
      },
      {
        type: "removed",
        items: [
          "Orphaned terminal overlay removed from easter eggs (Konami Code was the only trigger)",
        ],
      },
    ],
  },
  {
    version: "v1.2.0",
    date: "June 2025",
    changes: [
      {
        type: "new",
        items: [
          "Added Changelog card — because transparency matters",
          "Added Resource Drop section with curated dev links updated weekly",
          "New Bug of the Week card is now live",
          "Stack Breakdown — real product architecture deep-dives",
          "Launched Framework Wars — honest head-to-head comparisons",
          "GitHub Gems — underrated repos worth starring, handpicked weekly",
        ],
      },
      {
        type: "improved",
        items: [
          "More page redesigned — cleaner layout, new card categories",
          "Navigation flow improved between content pages",
        ],
      },
      {
        type: "fixed",
        items: [
          "Easter egg keyboard shortcuts now case-insensitive",
          "Reduced easter eggs from 21 to 12 — higher quality, less noise",
        ],
      },
    ],
  },
  {
    version: "v1.1.0",
    date: "May 2025",
    changes: [
      {
        type: "new",
        items: [
          "Launched Dev Tips section with VS Code, Terminal, and CSS tips",
          "Tips & Lifehacks card with student-focused productivity content",
          "GitHub profile link added to the footer",
        ],
      },
      {
        type: "improved",
        items: [
          "Improved page load speed by lazy loading card images",
          "Rewrote About section — shorter and more honest",
        ],
      },
      {
        type: "fixed",
        items: [
          "Mobile menu was not closing after clicking a link",
          "Contact form was submitting without validation",
        ],
      },
    ],
  },
];

// ─── Config ──────────────────────────────────────────────────────────────────
const typeConfig: Record<ChangeType, { label: string; color: string; lineColor: string }> = {
  new:      { label: "New",      color: "#4ade80", lineColor: "rgba(74,222,128,0.18)" },
  improved: { label: "Improved", color: "#38bdf8", lineColor: "rgba(56,189,248,0.18)" },
  fixed:    { label: "Fixed",    color: "#fb923c", lineColor: "rgba(251,146,60,0.18)"  },
  removed:  { label: "Removed",  color: "#f87171", lineColor: "rgba(248,113,113,0.18)" },
};

// ─── Change Group ─────────────────────────────────────────────────────────────
function ChangeGroup({ group }: { group: ChangeGroup }) {
  const cfg = typeConfig[group.type];
  return (
    <div className="mb-7 last:mb-0">
      {/* Label + rule */}
      <div className="flex items-center gap-3 mb-3">
        <span
          className="text-[11px] font-rubik font-bold uppercase tracking-[0.15em] flex-shrink-0"
          style={{ color: cfg.color }}
        >
          {cfg.label}
        </span>
        <div className="h-px flex-1" style={{ background: cfg.lineColor }} />
      </div>

      {/* Items */}
      <ul className="space-y-2 pl-0">
        {group.items.map((item, i) => {
          const dashIdx = item.indexOf(" — ");
          const hasDash = dashIdx !== -1;
          const title = hasDash ? item.slice(0, dashIdx) : null;
          const desc  = hasDash ? item.slice(dashIdx + 3) : item;
          return (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
              <span
                className="mt-[0.35em] w-[5px] h-[5px] rounded-full flex-shrink-0"
                style={{ background: cfg.color, opacity: 0.5 }}
              />
              <span style={{ color: "#9191A8" }}>
                {title && (
                  <span className="font-medium" style={{ color: "#D4D4E8" }}>
                    {title}
                    {" "}—{" "}
                  </span>
                )}
                {desc}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ─── Release Section ──────────────────────────────────────────────────────────
function ReleaseSection({ release, index }: { release: Release; index: number }) {
  return (
    <FramerWrapper y={24} x={0} delay={index * 0.06}>
      <section id={release.version} className="scroll-mt-8">
        {/* Version header row */}
        <div
          className="flex items-center justify-between mb-6 pb-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-mono font-bold leading-none"
              style={{ fontSize: "clamp(28px, 4vw, 38px)", color: "#E4E4F0" }}
            >
              {release.version}
            </span>
            {release.isLatest && (
              <span
                className="text-[10px] font-rubik font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{
                  background: "rgba(99,102,241,0.14)",
                  color: "#818CF8",
                  border: "1px solid rgba(99,102,241,0.28)",
                }}
              >
                Latest
              </span>
            )}
          </div>
          <span
            className="text-xs font-rubik tabular-nums"
            style={{ color: "#52526B" }}
          >
            {release.date}
          </span>
        </div>

        {/* Change groups */}
        <div>
          {release.changes.map((group) => (
            <ChangeGroup key={group.type} group={group} />
          ))}
        </div>
      </section>
    </FramerWrapper>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const ChangelogPage = () => {
  return (
    <div
      className="min-h-dvh px-40 pt-14 pb-24 max-lg:px-8 max-md:px-5 max-sm:pt-20 max-sm:px-4"
    >
      {/* ── Page header ── */}
      <div className="flex flex-col gap-4 mb-14">
        <Link
          href="/more"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>

        <Badge variant="secondary" className="gap-1.5 py-1 w-fit">
          <History className="h-4 w-4" />
          Changelog
        </Badge>

        <Heading>What&apos;s New on This Site</Heading>

        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl text-primary max-sm:text-base leading-relaxed max-w-xl">
            Transparency builds trust. Every update, improvement, and fix — documented here.
          </p>
        </FramerWrapper>
      </div>

      {/* ── Two-column layout ── */}
      <div className="flex gap-20 max-lg:gap-0 max-lg:flex-col">

        {/* Left sticky nav — desktop only */}
        <aside className="w-44 flex-shrink-0 max-lg:hidden">
          <div className="sticky top-10">
            <p
              className="text-[10px] font-rubik uppercase tracking-[0.16em] mb-4"
              style={{ color: "#3E3E55" }}
            >
              Releases
            </p>
            <nav className="flex flex-col gap-0.5">
              {releases.map((r) => (
                <a
                  key={r.version}
                  href={`#${r.version}`}
                  className="group flex items-center gap-2 py-1.5 text-sm font-mono transition-colors"
                  style={{ color: "#52526B" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#D4D4E8";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = "#52526B";
                  }}
                >
                  {r.isLatest && (
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "#818CF8" }}
                    />
                  )}
                  {!r.isLatest && (
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "transparent", border: "1px solid #3E3E55" }}
                    />
                  )}
                  {r.version}
                </a>
              ))}
            </nav>

            {/* Divider */}
            <div
              className="my-6 h-px"
              style={{ background: "rgba(255,255,255,0.05)" }}
            />

            {/* Quick counts */}
            <div className="space-y-3">
              {[
                { n: "3",   label: "releases"  },
                { n: "20+", label: "features"  },
                { n: "4",   label: "bugs fixed" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col leading-none gap-0.5">
                  <span
                    className="font-mono text-xl font-bold"
                    style={{ color: "#818CF8" }}
                  >
                    {stat.n}
                  </span>
                  <span
                    className="text-[11px] font-rubik"
                    style={{ color: "#3E3E55" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right: releases + bottom sections */}
        <div className="flex-1 min-w-0">

          {/* Release list */}
          <div className="space-y-16">
            {releases.map((release, i) => (
              <ReleaseSection key={release.version} release={release} index={i} />
            ))}
          </div>

          {/* ── Bottom sections ── */}
          <div
            className="mt-20 pt-10 space-y-10"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            {/* What makes a good changelog */}
            <FramerWrapper y={20} x={0} delay={0.1}>
              <div>
                <p
                  className="text-[11px] font-rubik uppercase tracking-[0.15em] mb-5"
                  style={{ color: "#3E3E55" }}
                >
                  What makes a good changelog
                </p>
                <div className="grid grid-cols-2 gap-x-12 gap-y-5 max-sm:grid-cols-1">
                  {[
                    {
                      title: "Be specific",
                      body: '"Improved performance" means nothing. "Reduced load from 4.2s to 1.8s" means everything.',
                    },
                    {
                      title: "Be honest",
                      body: "If something was broken and you fixed it, say so. Accountability builds trust.",
                    },
                    {
                      title: "Keep it regular",
                      body: "Even small updates deserve a log entry. Frequency signals that the project is alive.",
                    },
                    {
                      title: "Version it",
                      body: "Semantic v1.x.x or date-based June 2025. Either works — pick one and stick to it.",
                    },
                  ].map((tip) => (
                    <div key={tip.title}>
                      <p
                        className="text-sm font-medium font-rubik mb-1"
                        style={{ color: "#D4D4E8" }}
                      >
                        {tip.title}
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#6B6B85" }}
                      >
                        {tip.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FramerWrapper>

            {/* Frequency table */}
            <FramerWrapper y={20} x={0} delay={0.15}>
              <div>
                <p
                  className="text-[11px] font-rubik uppercase tracking-[0.15em] mb-5"
                  style={{ color: "#3E3E55" }}
                >
                  Update frequency
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                        <th
                          className="text-left font-rubik font-medium py-2 pr-8 text-xs uppercase tracking-widest"
                          style={{ color: "#3E3E55" }}
                        >
                          Update type
                        </th>
                        <th
                          className="text-left font-rubik font-medium py-2 text-xs uppercase tracking-widest"
                          style={{ color: "#3E3E55" }}
                        >
                          Cadence
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { type: "New card or section", cadence: "Log immediately",  dot: "#4ade80" },
                        { type: "Bug fixes",           cadence: "Weekly batch",     dot: "#fb923c" },
                        { type: "Design changes",      cadence: "Log immediately",  dot: "#38bdf8" },
                        { type: "Content updates",     cadence: "Monthly summary",  dot: "#c084fc" },
                      ].map((row, i, arr) => (
                        <tr
                          key={row.type}
                          style={{
                            borderBottom:
                              i < arr.length - 1
                                ? "1px solid rgba(255,255,255,0.04)"
                                : "none",
                          }}
                        >
                          <td
                            className="py-3 pr-8"
                            style={{ color: "#9191A8" }}
                          >
                            {row.type}
                          </td>
                          <td className="py-3">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                style={{ background: row.dot }}
                              />
                              <span style={{ color: "#D4D4E8" }}>{row.cadence}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </FramerWrapper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangelogPage;