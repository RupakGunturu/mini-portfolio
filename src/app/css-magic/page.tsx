"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Palette, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const CssMagicPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Palette className="h-4 w-4" />
          CSS Magic
        </Badge>
        <Heading>Centering Things in CSS</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            The oldest joke in web development — except it is actually easy now.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The One-Liner</h2>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto mb-3">
{`/* Center anything, horizontally and vertically */
.parent {
  display: grid;
  place-items: center;
}`}
            </pre>
            <p className="text-sm text-muted-foreground">Three lines. Works every time. No magic numbers, no transforms, no flexbox gymnastics.</p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">All the Ways to Center</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Method</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Lines</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">When to Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">grid + place-items</td>
                    <td className="py-2 pr-4">3</td>
                    <td className="py-2 text-emerald-500 font-medium">Best — always reach for this first</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">flexbox + margin: auto</td>
                    <td className="py-2 pr-4">5</td>
                    <td className="py-2">When you need one-direction centering</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">position + transform</td>
                    <td className="py-2 pr-4">6</td>
                    <td className="py-2">When the parent has no fixed height</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-mono text-xs">text-align + line-height</td>
                    <td className="py-2 pr-4">4</td>
                    <td className="py-2">Inline elements and single-line text only</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Flexbox vs Grid — Quick Decision</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4">
                <h3 className="text-sm font-rubik font-semibold text-sky-500 mb-2">Use Flexbox</h3>
                <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                  <li>One-dimensional layouts (row OR column)</li>
                  <li>Content that should wrap naturally</li>
                  <li>Navigation bars, toolbars, centering a single item</li>
                </ul>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4">
                <h3 className="text-sm font-rubik font-semibold text-emerald-500 mb-2">Use Grid</h3>
                <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                  <li>Two-dimensional layouts (row AND column)</li>
                  <li>Explicit placements and overlapping elements</li>
                  <li>Page layouts, card grids, dashboards</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Pro Tips</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
              <li>Use <code className="text-xs bg-secondary px-1 py-0.5 rounded">gap</code> instead of margin on flex/grid children — cleaner spacing.</li>
              <li><code className="text-xs bg-secondary px-1 py-0.5 rounded">min-height: 100dvh</code> over <code className="text-xs bg-secondary px-1 py-0.5 rounded">100vh</code> — handles mobile browser toolbars.</li>
              <li><code className="text-xs bg-secondary px-1 py-0.5 rounded">aspect-ratio: 1</code> makes perfect squares without hardcoding sizes.</li>
              <li><code className="text-xs bg-secondary px-1 py-0.5 rounded">clamp(min, preferred, max)</code> — fluid typography without media queries.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CssMagicPage;
