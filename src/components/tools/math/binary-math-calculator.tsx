"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function BinaryMathCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState<"add" | "subtract">("add");
  const [output, setOutput] = useState("");

  const calculate = () => {
    const numA = parseInt(a, 2);
    const numB = parseInt(b, 2);
    if (isNaN(numA) || isNaN(numB)) { setOutput("Enter valid binary numbers"); return; }
    const result = op === "add" ? numA + numB : numA - numB;
    setOutput(`A:     ${a} (${numA})\nB:     ${b} (${numB})\nResult: ${result >= 0 ? result.toString(2) : "-" + Math.abs(result).toString(2)} (${result})`);
  };

  return (
    <ToolLayout id="binary-math-calculator">
      <ToolInput value={a} onChange={setA} placeholder="1010" label="Binary A" rows={1} />
      <div className="flex gap-2">
        {(["add", "subtract"] as const).map((o) => <button key={o} onClick={() => setOp(o)} className={`px-3 py-1.5 text-xs rounded-full border transition-all ${op === o ? "bg-[hsl(var(--primary-sky))] text-white border-[hsl(var(--primary-sky))]" : "border-border text-muted-foreground"}`}>{o === "add" ? "+" : "-"}</button>)}
      </div>
      <ToolInput value={b} onChange={setB} placeholder="1100" label="Binary B" rows={1} />
      <ToolButton onClick={calculate}>Calculate</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
