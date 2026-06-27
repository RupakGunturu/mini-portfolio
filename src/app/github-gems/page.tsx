"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Gem, ArrowLeft, ExternalLink, Star } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const GithubGemsPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Gem className="h-4 w-4" />
          GitHub Gems
        </Badge>
        <Heading>Vol. 1 — tldraw</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            One underrated GitHub repo every week. Handpicked. Worth starring.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">📦 tldraw/tldraw</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-500 border border-sky-500/20">TypeScript</span>
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">MIT License</span>
              <span className="text-xs font-poppins font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">~35k ⭐</span>
            </div>
            <a
              href="https://github.com/tldraw/tldraw"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[hsl(var(--primary-sky))] hover:underline mb-4"
            >
              github.com/tldraw/tldraw
              <ExternalLink className="w-3 h-3" />
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              tldraw is a fully functional, open-source infinite canvas drawing and whiteboard library
              that you can embed directly into any React application. Think Excalidraw or FigJam — but
              as an SDK you control.
            </p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">What Is It?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              A fully embeddable React library that gives you an infinite canvas with:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Freehand drawing with a natural feel</li>
              <li>Shapes, arrows, text, sticky notes</li>
              <li>Real-time multiplayer collaboration</li>
              <li>Undo/redo, zoom, pan</li>
              <li>Custom tools and shapes you can build yourself</li>
            </ul>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">How to Use It</h2>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-3">
{`npm install tldraw

import { Tldraw } from "tldraw";
import "tldraw/tldraw.css";

export default function Whiteboard() {
  return (
    &lt;div style={{ width: "100vw", height: "100vh" }}&gt;
      &lt;Tldraw /&gt;
    &lt;/div&gt;
  );
}`}
            </pre>
            <p className="text-sm text-muted-foreground">That&apos;s it. A fully working infinite canvas in your React app.</p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">What You Can Build</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>A collaborative whiteboard in a project management tool</li>
              <li>A design review tool where teammates annotate screenshots</li>
              <li>A teaching platform where instructors draw while explaining</li>
              <li>A multiplayer brainstorming app for a hackathon</li>
              <li>A portfolio page with an interactive &ldquo;about me&rdquo; canvas</li>
            </ul>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Feature</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">tldraw</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Basic Canvas API</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Ready to embed</td><td className="py-2 pr-4 text-emerald-500">✅</td><td className="py-2 text-red-400">❌ Build from scratch</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Freehand drawing</td><td className="py-2 pr-4 text-emerald-500">✅</td><td className="py-2 text-red-400">❌</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Multiplayer sync</td><td className="py-2 pr-4 text-emerald-500">✅</td><td className="py-2 text-red-400">❌</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Custom shapes</td><td className="py-2 pr-4 text-emerald-500">✅</td><td className="py-2 text-emerald-500">✅</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">React integration</td><td className="py-2 pr-4 text-emerald-500">✅ Native</td><td className="py-2 text-red-400">❌ Manual</td></tr>
                  <tr><td className="py-2 pr-4">MIT License</td><td className="py-2 pr-4 text-emerald-500">✅</td><td className="py-2">—</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex items-center gap-2 p-4 border border-emerald-500/20 bg-emerald-500/5 rounded-xl">
            <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
            <p className="text-sm text-emerald-600 font-poppins font-medium">
              Worth starring: Absolutely yes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GithubGemsPage;
