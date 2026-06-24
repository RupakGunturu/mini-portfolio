"use client";
interface ToolInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  label?: string;
  rows?: number;
}

export default function ToolInput({ value, onChange, placeholder = "Enter input...", label = "Input", rows = 8 }: ToolInputProps) {
  return (
    <div className="w-full">
      <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full p-4 bg-secondary/50 border border-border rounded-lg text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[hsl(var(--primary-sky))]/50 transition-colors resize-y"
      />
    </div>
  );
}
