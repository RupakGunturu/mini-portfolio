"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function EmojiCombiner() {
  const [emoji1, setEmoji1] = useState("😀");
  const [emoji2, setEmoji2] = useState("🔥");
  const [output, setOutput] = useState("");

  const combine = () => { setOutput(`${emoji1}${emoji2}`); };

  return (
    <ToolLayout id="emoji-combiner">
      <div className="grid grid-cols-2 gap-4">
        <ToolInput value={emoji1} onChange={setEmoji1} placeholder="😀" label="Emoji 1" rows={1} />
        <ToolInput value={emoji2} onChange={setEmoji2} placeholder="🔥" label="Emoji 2" rows={1} />
      </div>
      <ToolButton onClick={combine}>Combine</ToolButton>
      {output && <div className="text-center p-6 bg-secondary/50 border border-border rounded-xl"><span className="text-6xl">{output}</span></div>}
    </ToolLayout>
  );
}
