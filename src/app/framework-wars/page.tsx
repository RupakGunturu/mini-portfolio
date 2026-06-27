"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Trophy, ArrowLeft } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const FrameworkWarsPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Trophy className="h-4 w-4" />
          Framework Wars
        </Badge>
        <Heading>React vs Vue</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Two frameworks. One winner for your use case. Let&apos;s actually compare them.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">At a Glance</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Category</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">React</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Vue</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Created by</td><td className="py-2 pr-4">Meta (Facebook)</td><td className="py-2">Evan You (community)</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">First released</td><td className="py-2 pr-4">2013</td><td className="py-2">2014</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Latest version</td><td className="py-2 pr-4">React 19</td><td className="py-2">Vue 3</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Language</td><td className="py-2 pr-4">JavaScript / JSX</td><td className="py-2">JavaScript / SFC</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">GitHub Stars</td><td className="py-2 pr-4">220k+</td><td className="py-2">207k+</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Learning curve</td><td className="py-2 pr-4">Medium–High</td><td className="py-2">Low–Medium</td></tr>
                  <tr><td className="py-2 pr-4">Job market demand</td><td className="py-2 pr-4 text-emerald-500 font-medium">Very High</td><td className="py-2">Moderate</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">🧠 Philosophy Difference</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              <strong>React</strong> is a library, not a framework. It only handles the UI layer. Routing, state management, form handling — you bring your own tools.
              Maximum flexibility but more decisions to make.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Vue</strong> is a progressive framework. It comes with more built-in — a router, state management (Pinia), and a single-file component system. Less setup, more convention.
            </p>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">📝 Code Comparison</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-rubik font-semibold text-sky-500 mb-2">React</h3>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() => 
        setCount(count + 1)
      }&gt;
        Increment
      &lt;/button&gt;
    &lt;/div&gt;
  );
}`}
                </pre>
              </div>
              <div>
                <h3 className="text-sm font-rubik font-semibold text-emerald-500 mb-2">Vue</h3>
                <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`&lt;template&gt;
  &lt;div&gt;
    &lt;p&gt;Count: {{ count }}&lt;/p&gt;
    &lt;button @click="count++"&gt;
      Increment
    &lt;/button&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from "vue";
const count = ref(0);
&lt;/script&gt;`}
                </pre>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="border border-border rounded-xl bg-card p-6">
              <h2 className="text-lg font-rubik font-bold text-emerald-500 mb-3">✅ Where React Wins</h2>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
                <li><strong>Job market</strong> — Dominates job listings globally</li>
                <li><strong>Ecosystem</strong> — More libraries, more community resources</li>
                <li><strong>Flexibility</strong> — Build the stack your way</li>
                <li><strong>React Native</strong> — Use same knowledge for mobile apps</li>
                <li><strong>Meta backing</strong> — Long-term support guaranteed</li>
              </ul>
            </section>

            <section className="border border-border rounded-xl bg-card p-6">
              <h2 className="text-lg font-rubik font-bold text-emerald-500 mb-3">✅ Where Vue Wins</h2>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5">
                <li><strong>Beginner friendly</strong> — Easier to learn</li>
                <li><strong>SFCs</strong> — HTML, CSS, JS in one file</li>
                <li><strong>Less boilerplate</strong> — Less setup code</li>
                <li><strong>Scoped CSS built-in</strong> — No CSS modules setup</li>
                <li><strong>Smaller bundle size</strong> — Lighter out of the box</li>
              </ul>
            </section>
          </div>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-4">🎯 Verdict</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-muted-foreground">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left font-rubik font-semibold text-foreground py-2 pr-4">Your Situation</th>
                    <th className="text-left font-rubik font-semibold text-foreground py-2">Pick</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Want a job ASAP</td><td className="py-2 text-sky-500 font-medium">React</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Building your first project ever</td><td className="py-2 text-emerald-500 font-medium">Vue</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Building a mobile app too</td><td className="py-2 text-sky-500 font-medium">React</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Working in a startup</td><td className="py-2 text-sky-500 font-medium">React</td></tr>
                  <tr className="border-b border-border/50"><td className="py-2 pr-4">Small internal tool</td><td className="py-2 text-emerald-500 font-medium">Vue</td></tr>
                  <tr><td className="py-2 pr-4">Want cleaner code</td><td className="py-2 text-emerald-500 font-medium">Vue</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              If you want to get hired — learn React. If you want to enjoy building — try Vue first. The concepts transfer easily between both.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default FrameworkWarsPage;
