"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function FibonacciGenerator() {
  const [count, setCount] = useState(20);
  const [result, setResult] = useState("");

  const generate = () => {
    const fib: number[] = [0, 1];
    for (let i = 2; i < count; i++) fib.push(fib[i - 1] + fib[i - 2]);
    setResult(fib.slice(0, count).join(", "));
  };

  return (
    <ToolLayout id="fibonacci-generator">
      <div className="flex items-center gap-4">
        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Count</label>
          <input type="number" value={count} onChange={(e) => setCount(Math.min(100, Math.max(1, Number(e.target.value))))} className="w-24 p-2.5 bg-secondary/50 border border-border rounded-lg text-sm font-mono text-foreground" />
        </div>
        <ToolButton onClick={generate}>Generate</ToolButton>
      </div>
      <ToolOutput value={result} />
    </ToolLayout>
  );
}
