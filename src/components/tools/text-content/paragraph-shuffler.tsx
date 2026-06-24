"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function ParagraphShuffler() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const shuffle = () => {
    const lines = input.split("\n").filter(Boolean);
    for (let i = lines.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [lines[i], lines[j]] = [lines[j], lines[i]]; }
    setOutput(lines.join("\n\n"));
  };

  return (
    <ToolLayout id="paragraph-shuffler">
      <ToolInput value={input} onChange={setInput} placeholder="Enter paragraphs (one per line or double newline separated)..." label="Input" rows={10} />
      <ToolButton onClick={shuffle}>Shuffle</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
