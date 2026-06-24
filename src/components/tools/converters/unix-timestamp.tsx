"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function UnixTimestamp() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const toUnix = () => {
    const d = new Date(input || Date.now());
    setOutput(`Unix timestamp: ${Math.floor(d.getTime() / 1000)}\nISO: ${d.toISOString()}\nUTC: ${d.toUTCString()}`);
  };

  const toDate = () => {
    const ts = parseInt(input, 10);
    const d = new Date(isNaN(ts) ? input : ts * 1000);
    setOutput(`Date: ${d.toLocaleString()}\nISO: ${d.toISOString()}\nUTC: ${d.toUTCString()}\nUnix: ${Math.floor(d.getTime() / 1000)}`);
  };

  return (
    <ToolLayout id="unix-timestamp">
      <ToolInput value={input} onChange={setInput} placeholder="Enter date string or unix timestamp..." label="Input" rows={2} />
      <div className="flex gap-2">
        <ToolButton onClick={toUnix}>Date → Unix</ToolButton>
        <ToolButton onClick={toDate} variant="secondary">Unix → Date</ToolButton>
      </div>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
