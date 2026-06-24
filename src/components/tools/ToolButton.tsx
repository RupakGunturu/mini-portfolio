"use client";
interface ToolButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function ToolButton({ onClick, children, variant = "primary", className = "" }: ToolButtonProps) {
  const base = "inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all";
  const variants = {
    primary: "bg-[hsl(var(--primary-sky))] text-white hover:opacity-90",
    secondary: "bg-secondary border border-border text-foreground hover:bg-secondary/80",
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}
