"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function Base64Encoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const encode = () => {
    try {
      setOutput(btoa(unescape(encodeURIComponent(input))));
      setError("");
    } catch (e: any) { setError(e.message); }
  };

  const decode = () => {
    try {
      setOutput(decodeURIComponent(escape(atob(input))));
      setError("");
    } catch (e: any) { setError("Invalid Base64 string"); }
  };

  return (
    <ToolLayout id="base64-encoder">
      <ToolInput value={input} onChange={setInput} placeholder="Enter text to encode/decode..." label="Input" rows={6} />
      <div className="flex gap-2">
        <ToolButton onClick={encode}>Encode</ToolButton>
        <ToolButton onClick={decode} variant="secondary">Decode</ToolButton>
      </div>
      {error && <p className="text-sm text-red-500 font-mono">{error}</p>}
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
