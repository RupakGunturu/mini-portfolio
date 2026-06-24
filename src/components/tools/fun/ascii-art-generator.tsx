"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function AsciiArtGenerator() {
  const [input, setInput] = useState("HELLO");
  const [font, setFont] = useState("standard");
  const [output, setOutput] = useState("");

  const fonts: Record<string, Record<string, string[]>> = {
    standard: {
      H: ["#   #", "#   #", "#####", "#   #", "#   #"],
      E: ["#####", "#    ", "#### ", "#    ", "#####"],
      L: ["#    ", "#    ", "#    ", "#    ", "#####"],
      O: [" ### ", "#   #", "#   #", "#   #", " ### "],
      " ": ["     ", "     ", "     ", "     ", "     "],
    },
  };

  const generate = () => {
    const chars = input.toUpperCase().split("");
    const lines = Array(5).fill("");
    const f = fonts.standard;
    chars.forEach((c) => {
      const charLines = f[c] || f[" "];
      charLines.forEach((line, i) => { lines[i] += line + " "; });
    });
    setOutput(lines.join("\n"));
  };

  return (
    <ToolLayout id="ascii-art-generator">
      <ToolInput value={input} onChange={setInput} placeholder="HELLO" label="Text" rows={1} />
      <ToolButton onClick={generate}>Generate</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
