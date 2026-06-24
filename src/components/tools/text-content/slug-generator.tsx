"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function SlugGenerator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generate = () => {
    setOutput(input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, ""));
  };

  return (
    <ToolLayout id="slug-generator">
      <ToolInput value={input} onChange={setInput} placeholder="Enter text to convert to slug..." label="Input Text" rows={3} />
      <ToolButton onClick={generate}>Generate Slug</ToolButton>
      <ToolOutput value={output} label="URL Slug" />
    </ToolLayout>
  );
}
