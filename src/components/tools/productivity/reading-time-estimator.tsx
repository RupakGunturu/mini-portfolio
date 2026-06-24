"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function ReadingTimeEstimator() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");

  const estimate = () => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    setOutput(`Words: ${words}\nReading time: ${hours > 0 ? `${hours}h ` : ""}${mins}min\nSpeaking time: ${Math.ceil(words / 130)} min`);
  };

  return (
    <ToolLayout id="reading-time-estimator">
      <ToolInput value={text} onChange={setText} placeholder="Paste article text..." label="Text" rows={10} />
      <ToolButton onClick={estimate}>Estimate</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
