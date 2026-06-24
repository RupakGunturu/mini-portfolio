"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function MetaDescriptionWriter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    const words = input.trim().split(/\s+/).slice(0, 20);
    const desc = words.join(" ");
    setOutput(desc.length > 155 ? desc.slice(0, 152) + "..." : desc);
  };

  return (
    <ToolLayout id="meta-description-writer">
      <ToolInput value={input} onChange={setInput} placeholder="Paste page content..." label="Content" rows={6} />
      <ToolButton onClick={generate}>Generate Meta Description</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
