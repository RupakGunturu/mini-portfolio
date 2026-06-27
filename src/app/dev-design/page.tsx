"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Paintbrush, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const DevDesignPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Paintbrush className="h-4 w-4" />
          Dev Design
        </Badge>
        <Heading>UI Rules for Non-Designers</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            You do not need to be a designer to make things look good. Just follow these rules.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">1. Spacing is Everything</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Bad spacing is the #1 reason developer-made UIs look off. Use a consistent scale (4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px).
              Elements that are related should be close together. Elements that are not should have breathing room.
            </p>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`/* Bad — cramped and inconsistent */
.card { padding: 8px; margin: 5px; }

/* Good — consistent 4px scale */
.card { padding: 16px; margin: 12px; }`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">2. Two Fonts Maximum</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              One heading font (bold, impactful) + one body font (readable, clean). That is all you need.
              Using more than two fonts is the fastest way to make a site look unprofessional.
            </p>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p><strong>Good pairings:</strong> Inter + JetBrains Mono, Poppins + Rubik, Playfair Display + Lato</p>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">3. Color Rules</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p><strong>Primary</strong> — your brand color. Use it for links, buttons, accents.</p>
              <p><strong>Background</strong> — white or off-white (light mode), dark gray (dark mode).</p>
              <p><strong>Text</strong> — near-black on light, near-white on dark. Never pure black on pure white (too harsh).</p>
              <p><strong>Semantic</strong> — green for success, red for errors, amber for warnings.</p>
            </div>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mt-3">
{`:root {
  --primary: #3b82f6;      /* one accent color */
  --bg: #fafafa;            /* soft off-white */
  --text: #1a1a1a;          /* near-black */
  --border: #e5e7eb;        /* subtle borders */
}`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">4. Consistency Over Creativity</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
              <li>All buttons should look the same. Pick a style and stick to it.</li>
              <li>All cards should have the same border-radius, padding, shadow.</li>
              <li>All form inputs should match — same height, border, focus state.</li>
              <li>If you use rounded buttons everywhere, do not suddenly make one square.</li>
            </ul>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">5. The 60-30-10 Rule</h2>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p><strong>60%</strong> — neutral background</p>
              <p><strong>30%</strong> — secondary elements (cards, sidebars)</p>
              <p><strong>10%</strong> — accent color (buttons, links, highlights)</p>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Golden Rule</h2>
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4">
              <p className="text-sm text-emerald-600 font-poppins font-medium">
                Steal like an artist. Find a site you like, analyze its spacing/fonts/colors, and apply the same system to your project.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DevDesignPage;
