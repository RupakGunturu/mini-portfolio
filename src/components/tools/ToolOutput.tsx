"use client";
import CopyButton from "./CopyButton";

interface ToolOutputProps {
  value: string;
  label?: string;
  mono?: boolean;
}

export default function ToolOutput({ value, label = "Output", mono = true }: ToolOutputProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        {value && <CopyButton text={value} />}
      </div>
      <pre className={`w-full min-h-[120px] max-h-[400px] overflow-auto p-4 bg-secondary/50 border border-border rounded-lg text-sm ${mono ? "font-mono" : "font-poppins"} text-foreground whitespace-pre-wrap break-all`}>
        {value || "Output will appear here..."}
      </pre>
    </div>
  );
}
