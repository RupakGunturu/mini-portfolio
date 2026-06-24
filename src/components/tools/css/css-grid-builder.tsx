"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function CssGridBuilder() {
  const [columns, setColumns] = useState("1fr 1fr 1fr");
  const [rows, setRows] = useState("auto");
  const [gap, setGap] = useState(16);
  const [output, setOutput] = useState("");

  const generate = () => setOutput(`display: grid;\ngrid-template-columns: ${columns};\ngrid-template-rows: ${rows};\ngap: ${gap}px;`);

  return (
    <ToolLayout id="css-grid-builder">
      <div><label className="text-[10px] text-muted-foreground">Columns</label><input value={columns} onChange={(e) => setColumns(e.target.value)} className="w-full p-2 bg-secondary/50 border border-border rounded text-sm font-mono text-foreground" placeholder="1fr 1fr 1fr" /></div>
      <div><label className="text-[10px] text-muted-foreground">Rows</label><input value={rows} onChange={(e) => setRows(e.target.value)} className="w-full p-2 bg-secondary/50 border border-border rounded text-sm font-mono text-foreground" placeholder="auto" /></div>
      <div><label className="text-[10px] text-muted-foreground">Gap: {gap}px</label><input type="range" min="0" max="32" value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full accent-[hsl(var(--primary-sky))]" /></div>
      <div className="p-4 bg-secondary/50 border border-border rounded-lg" style={{ display: "grid", gridTemplateColumns: columns, gridTemplateRows: rows, gap: `${gap}px` }}>
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 bg-[hsl(var(--primary-sky))] rounded" />)}
      </div>
      <ToolButton onClick={generate}>Generate CSS</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
