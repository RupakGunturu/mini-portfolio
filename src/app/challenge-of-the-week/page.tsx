"use client";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Target, ArrowLeft, Lightbulb } from "lucide-react";
import Link from "next/link";
import FramerWrapper from "@/components/animation/FramerWrapper";

const ChallengeOfTheWeekPage = () => {
  return (
    <div className="min-h-dvh flex flex-col px-40 pt-14 pb-8 max-lg:px-8 max-md:p-4 max-sm:pt-20 overflow-hidden">
      <div className="w-full relative flex flex-col items-start gap-5">
        <Link href="/more" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[hsl(var(--primary-sky))] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to More
        </Link>
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Target className="h-4 w-4" />
          Challenge of the Week
        </Badge>
        <Heading>Flatten a Nested Array</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Solve it. Learn something. Move on.
          </p>
        </FramerWrapper>

        <div className="w-full space-y-6 mt-4">
          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">The Challenge</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Write a function that takes a nested array and returns a flat array with all values in order.
              Handle <strong>any depth</strong> of nesting.
            </p>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-foreground overflow-x-auto">
{`Input:  [1, [2, [3, [4, 5]]], 6]
Output: [1, 2, 3, 4, 5, 6]

Input:  [[1, 2], [3, [4, [5]]]]
Output: [1, 2, 3, 4, 5]`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">Rules</h2>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Do not use <code className="text-xs bg-secondary px-1 py-0.5 rounded">Array.prototype.flat()</code> — that would be cheating.</li>
              <li>Do not use Lodash or any external library.</li>
              <li>Bonus: Solve it with recursion AND with a stack.</li>
            </ul>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">💡 Solution</h2>

            <h3 className="text-sm font-rubik font-semibold text-foreground mb-2">Recursive Approach</h3>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto mb-4">
{`function flatten(arr) {
  let result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}`}
            </pre>

            <h3 className="text-sm font-rubik font-semibold text-foreground mb-2">Iterative (Stack) Approach</h3>
            <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono text-emerald-400 overflow-x-auto">
{`function flatten(arr) {
  const stack = [...arr];
  const result = [];
  while (stack.length) {
    const item = stack.shift();
    if (Array.isArray(item)) {
      stack.unshift(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}`}
            </pre>
          </section>

          <section className="border border-border rounded-xl bg-card p-6">
            <h2 className="text-lg font-rubik font-bold text-foreground mb-3">What You Learned</h2>
            <ul className="space-y-3">
              {[
                { icon: Lightbulb, title: "Recursion", desc: "A function that calls itself — elegant but risks stack overflow for very deep nesting." },
                { icon: Lightbulb, title: "Stack data structure", desc: "An iterative approach avoids recursion limits and is often faster." },
                { icon: Lightbulb, title: "Array.isArray()", desc: "Always check if a value is an array before treating it as one." },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-rubik font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ChallengeOfTheWeekPage;
