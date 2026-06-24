"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function SemverExplainer() {
  const [input, setInput] = useState("1.4.2");
  const [output, setOutput] = useState("");

  const explain = () => {
    const parts = input.split(".");
    if (parts.length !== 3 || parts.some((p) => isNaN(Number(p)))) { setOutput("Enter valid semver (e.g. 1.4.2)"); return; }
    const [major, minor, patch] = parts.map(Number);
    setOutput(`Version: ${input}\n\nMajor: ${major} — Breaking changes\nMinor: ${minor} — New features (backward compatible)\nPatch: ${patch} — Bug fixes\n\nNext versions:\n  Patch: ${major}.${minor}.${patch + 1}\n  Minor: ${major}.${minor + 1}.0\n  Major: ${major + 1}.0.0`);
  };

  return (
    <ToolLayout id="semver-explainer">
      <ToolInput value={input} onChange={setInput} placeholder="1.4.2" label="Version" rows={1} />
      <ToolButton onClick={explain}>Explain</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
