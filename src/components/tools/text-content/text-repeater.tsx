"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function TextRepeater() {
  const [text, setText] = useState("");
  const [count, setCount] = useState(5);
  const [delimiter, setDelimiter] = useState("\n");
  const [output, setOutput] = useState("");

  const repeat = () => setOutput(Array(count).fill(text).join(delimiter));

  return (
    <ToolLayout id="text-repeater">
      <ToolInput value={text} onChange={setText} placeholder="Enter text to repeat..." label="Text" rows={2} />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Count</label>
          <input type="number" value={count} onChange={(e) => setCount(Math.min(1000, Math.max(1, Number(e.target.value))))} className="w-full p-3 bg-secondary/50 border border-border rounded-lg text-sm font-mono text-foreground" />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Delimiter</label>
          <input value={delimiter} onChange={(e) => setDelimiter(e.target.value)} className="w-full p-3 bg-secondary/50 border border-border rounded-lg text-sm font-mono text-foreground" placeholder="\\n" />
        </div>
      </div>
      <ToolButton onClick={repeat}>Repeat</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
