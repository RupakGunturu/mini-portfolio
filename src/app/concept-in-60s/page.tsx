"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Timer, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const ConceptIn60sPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Timer className="h-4 w-4" />
          Concept in 60s
        </Badge>
        <Heading>Debouncing vs Throttling</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            One concept. 60 seconds. No fluff.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">What Are They?</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Both are techniques to <strong>control how often a function runs</strong>. Both are used for performance optimization.
              But they solve different problems.
            </p>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p><strong>Debouncing</strong> — Wait until the user stops doing something, then run the function.</p>
              <p className="mt-2"><strong>Throttling</strong> — Run the function at most once every N milliseconds, no matter how often it is triggered.</p>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">🔄 Debouncing Explained</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Imagine a search bar that fetches results as you type. Without debouncing, it fires an API call on every keystroke.
              With debouncing, it waits until you <em>stop typing</em> — then fires once.
            </p>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-3">
{`function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const search = debounce(async (query) => {
  const res = await fetch(\`/api/search?q=\${query}\`);
  // update UI
}, 300);`}
            </pre>
            <p className="text-xs text-muted-foreground/60">Use debouncing for: search inputs, form autosave, window resize handlers.</p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">⏱️ Throttling Explained</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Imagine tracking scroll position. Without throttling, the event fires hundreds of times per second.
              With throttling, it fires at most once every 100ms — smooth and performant.
            </p>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto mb-3">
{`function throttle(fn, limit) {
  let inThrottle = false;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

const handleScroll = throttle(() => {
  console.log("Scrolled!", window.scrollY);
}, 100);`}
            </pre>
            <p className="text-xs text-muted-foreground/60">Use throttling for: scroll events, resize events, mousemove, game loops.</p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">When to Use What</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Scenario</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4">Search input that calls an API</td>
                    <td className="py-2 text-emerald-500 font-medium">Debounce</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4">Save button that sends a request</td>
                    <td className="py-2 text-emerald-500 font-medium">Debounce</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4">Scrolling to load more content</td>
                    <td className="py-2 text-amber-500 font-medium">Throttle</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4">Resize event to recalculate layout</td>
                    <td className="py-2 text-amber-500 font-medium">Throttle</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Button to prevent double-click</td>
                    <td className="py-2 text-emerald-500 font-medium">Debounce</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">TL;DR</h2>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p><strong>Debounce</strong> — &ldquo;Wait until you are done.&rdquo;</p>
              <p className="mt-2"><strong>Throttle</strong> — &ldquo;At most once per interval.&rdquo;</p>
              <p className="mt-2 text-xs text-muted-foreground/60">
                In production, use Lodash&apos;s <code className="text-[10px] bg-secondary px-1 py-0.5 rounded">_.debounce()</code> and <code className="text-[10px] bg-secondary px-1 py-0.5 rounded">_.throttle()</code> — they handle edge cases.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ConceptIn60sPage;
