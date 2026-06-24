"use client";
import { ArrowLeft, BookOpen, Copy, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cheatSheets } from "@/config/cheat-sheets.config";
import { useParams } from "next/navigation";
import { useState } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  css: "bg-sky-500/10 text-sky-500 border-sky-500/20", javascript: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  react: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20", typescript: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  "computer-science": "bg-violet-500/10 text-violet-500 border-violet-500/20", devops: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "version-control": "bg-orange-500/10 text-orange-500 border-orange-500/20", backend: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  python: "bg-lime-500/10 text-lime-500 border-lime-500/20", database: "bg-teal-500/10 text-teal-500 border-teal-500/20",
  security: "bg-red-500/10 text-red-500 border-red-500/20", performance: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  accessibility: "bg-pink-500/10 text-pink-500 border-pink-500/20", productivity: "bg-sky-400/10 text-sky-400 border-sky-400/20",
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} className="ml-2 p-1 rounded hover:bg-secondary transition-colors" title="Copy">
      {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-muted-foreground" />}
    </button>
  );
}

export default function CheatSheetPage() {
  const params = useParams();
  const id = params.id as string;
  const sheet = cheatSheets.find((c) => c.id === id);

  if (!sheet) notFound();

  const colors = CATEGORY_COLORS[sheet.category] || "bg-[hsl(var(--primary-sky))]/10 text-[hsl(var(--primary-sky))] border-[hsl(var(--primary-sky))]/20";

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border backdrop-blur-md" style={{ backgroundColor: "hsl(var(--background) / 0.85)" }}>
        <div className="max-w-5xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          <Link href="/cheat-sheets" className="inline-flex items-center gap-2 font-poppins text-xs font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors group">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg border border-border bg-secondary group-hover:border-[hsl(var(--primary-sky))]/50 group-hover:bg-[hsl(var(--primary-sky))]/10 transition-all">
              <ArrowLeft className="w-3.5 h-3.5" />
            </span>
            <span className="hidden sm:inline">Back to Cheat Sheets</span>
          </Link>
          <div className="flex items-center gap-2 font-poppins text-[11px] text-muted-foreground/60 tracking-wider">
            <span className="uppercase">Cheat Sheets</span>
            <span className="text-muted-foreground/30">/</span>
            <span className="uppercase font-medium truncate max-w-[140px] sm:max-w-none" style={{ color: "hsl(var(--primary-sky))" }}>{sheet.title}</span>
          </div>
          <div />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center px-4 md:px-8 py-10 md:py-14">
        <div className="w-full max-w-5xl">
          {/* Header block */}
          <div className="mb-10 md:mb-14">
            <div className="flex items-center gap-2.5 mb-5">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-poppins text-[10px] font-semibold tracking-[0.14em] uppercase border ${colors}`}>
                <BookOpen className="w-3 h-3" />
                {sheet.category.replace(/-/g, " ")}
              </span>
            </div>
            <div className="relative pl-5 md:pl-6 mb-6">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full" style={{ background: "linear-gradient(to bottom, hsl(var(--primary-sky)), hsl(var(--primary-sky) / 0.2))", boxShadow: "0 0 12px -2px hsl(var(--primary-sky) / 0.5)" }} />
              <h1 className="font-poppins font-bold text-foreground text-2xl sm:text-3xl md:text-5xl leading-tight mb-3">{sheet.title}</h1>
              <p className="font-poppins text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed">{sheet.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 mb-8">
              {sheet.tags.map((tag) => (
                <span key={tag} className="font-poppins text-[10px] font-medium tracking-[0.13em] uppercase px-3 py-1 rounded-md border border-border text-muted-foreground transition-colors hover:border-[hsl(var(--primary-sky))]/40 hover:text-foreground">{tag}</span>
              ))}
            </div>
            <div className="relative h-px">
              <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--primary-sky))] via-[hsl(var(--primary-sky))]/30 to-transparent" />
              <div className="absolute inset-0 blur-sm" style={{ background: "linear-gradient(to right, hsl(var(--primary-sky) / 0.5), transparent)" }} />
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {sheet.content.map((section, si) => (
              <div key={si} className="rounded-2xl border border-border overflow-hidden" style={{ background: "hsl(var(--card))" }}>
                <div className="flex items-center gap-2 px-5 py-3 border-b border-border" style={{ background: "hsl(var(--secondary) / 0.5)" }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
                  <span className="ml-auto font-poppins text-[10px] tracking-widest uppercase" style={{ color: "hsl(var(--primary-sky) / 0.7)" }}>{section.title}</span>
                </div>
                <div className="p-4 md:p-6">
                  <div className="space-y-2">
                    {section.items.map((item, ii) => (
                      <div key={ii} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50 hover:border-[hsl(var(--primary-sky))]/20 transition-colors">
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-poppins text-sm font-semibold text-foreground min-w-[120px]">{item.label}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          {item.code && (
                            <div className="flex items-center gap-2 mb-1">
                              <code className="font-mono text-xs text-[hsl(var(--primary-sky))] bg-[hsl(var(--primary-sky))]/5 px-2 py-0.5 rounded break-all">{item.code}</code>
                              <CopyButton text={item.code} />
                            </div>
                          )}
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
