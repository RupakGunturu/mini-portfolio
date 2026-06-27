"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Atom, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const ReactDeepDivePage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Atom className="h-4 w-4" />
          React Deep Dive
        </Badge>
        <Heading>useEffect — The Complete Picture</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            The hook everyone uses. The hook almost everyone misuses. Let us fix that.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">When Does useEffect Run?</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Dependency Array</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Runs</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">undefined</td>
                    <td className="py-2">After every render (avoid this)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">[]</td>
                    <td className="py-2">Only on mount (first render)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2 pr-4 font-mono text-xs">[a, b]</td>
                    <td className="py-2">On mount + whenever a or b change</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Cleanup Function</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              If your effect sets up something (event listener, interval, subscription), <strong>clean it up</strong>.
              The function you return from useEffect runs when the component unmounts or before the effect re-runs.
            </p>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`useEffect(() => {
  const timer = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(timer);  // ✅ cleanup
}, []);`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Common Mistakes</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-rubik font-semibold text-red-500 mb-1">❌ Missing dependencies</h3>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-red-400 overflow-x-auto">
{`useEffect(() => {
  fetch(\`/api/user/\${userId}\`);
}, []);  // userId changes but effect never re-runs`}
                </pre>
              </div>
              <div>
                <h3 className="text-sm font-rubik font-semibold text-emerald-500 mb-1">✅ Correct</h3>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto">
{`useEffect(() => {
  fetch(\`/api/user/\${userId}\`);
}, [userId]);  // re-fetches when userId changes`}
                </pre>
              </div>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Do You Even Need useEffect?</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>You might not. React 18+ has better alternatives:</p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li><strong>Derived state</strong> — <code className="text-xs bg-secondary px-1 py-0.5 rounded">const fullName = firstName + " " + lastName;</code> — no effect needed.</li>
                <li><strong>Event handlers</strong> — Fetch data <em>when the user clicks</em>, not on mount.</li>
                <li><strong>Custom hooks</strong> — <code className="text-xs bg-secondary px-1 py-0.5 rounded">useQuery</code> from TanStack Query handles fetching + caching + loading states.</li>
              </ul>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">TL;DR</h2>
            <div className="bg-secondary/50 rounded-lg p-4 text-sm text-muted-foreground space-y-1">
              <p>1. Always declare the dependency array.</p>
              <p>2. Always clean up subscriptions.</p>
              <p>3. If you can compute it from existing state/props, do not use useEffect.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ReactDeepDivePage;
