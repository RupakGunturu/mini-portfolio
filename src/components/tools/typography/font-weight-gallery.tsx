"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function FontWeightGallery() {
  const [font, setFont] = useState("Inter");
  const weights = [100, 200, 300, 400, 500, 600, 700, 800, 900];

  return (
    <ToolLayout id="font-weight-gallery">
      <div className="flex gap-2 items-center">
        <input value={font} onChange={(e) => setFont(e.target.value)} className="flex-1 p-2.5 bg-secondary/50 border border-border rounded-lg text-sm text-foreground" placeholder="Font name" />
      </div>
      <div className="space-y-2">
        {weights.map((w) => (
          <div key={w} className="p-3 bg-secondary/50 border border-border rounded-lg">
            <p style={{ fontFamily: font, fontWeight: w }} className="text-xl text-foreground">The quick brown fox jumps over the lazy dog</p>
            <p className="text-[10px] text-muted-foreground mt-1">{w}</p>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
