"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function HtmlEntityEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const encode = () => setOutput(input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;"));
  const decode = () => { const t = document.createElement("textarea"); t.innerHTML = input; setOutput(t.value); };

  return (
    <ToolLayout id="html-entity-encoder">
      <ToolInput value={input} onChange={setInput} placeholder="Enter text..." label="Input" rows={4} />
      <div className="flex gap-2">
        <ToolButton onClick={encode}>Encode</ToolButton>
        <ToolButton onClick={decode} variant="secondary">Decode</ToolButton>
      </div>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
