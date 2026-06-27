"use client";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface MoreCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  gradient: string;
  size?: "sm" | "md" | "lg";
  asButton?: boolean;
  buttonIcon?: LucideIcon;
  onButtonClick?: () => void;
  overlay?: React.ReactNode;
}

const sizeMap = {
  sm: "min-h-[160px]",
  md: "min-h-[220px]",
  lg: "min-h-[300px]",
};

export default function MoreCard({
  icon: Icon,
  title,
  description,
  href,
  gradient,
  size = "md",
  asButton,
  buttonIcon: ButtonIcon,
  onButtonClick,
  overlay,
}: MoreCardProps) {
  const content = (
    <div className="relative w-full overflow-hidden border border-border rounded-xl bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group">
      <div className="absolute inset-0 bg-gradient-to-br from-card to-secondary/30 transition-transform duration-700 group-hover:scale-[1.02]" />
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradient} mix-blend-overlay`} />
      <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "24px 24px" }} />
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`} />
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: "inset 0 0 0 1px rgba(var(--primary-sky), 0.15)" }} />

      {href && !asButton && (
        <span className="absolute top-5 right-5 w-9 h-9 border border-border/60 rounded-full flex items-center justify-center text-muted-foreground/60 group-hover:border-[hsl(var(--primary-sky))] group-hover:text-[hsl(var(--primary-sky))] group-hover:rotate-45 transition-all duration-300 z-10">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      )}

      <div className={`relative z-10 h-full flex flex-col justify-center items-center text-center p-6 ${sizeMap[size]}`}>
        <div className={`mb-4 w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg shadow-black/10 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="font-rubik font-bold text-lg leading-tight text-foreground mb-1.5 group-hover:text-[hsl(var(--primary-sky))] transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground max-w-[260px]">{description}</p>
        {ButtonIcon && (
          <div className="mt-3">
            <ButtonIcon className="w-5 h-5 text-muted-foreground/60" />
          </div>
        )}
      </div>

      {overlay && (
        <div className="absolute inset-0 z-20 backdrop-blur-[2px] bg-black/5 rounded-xl">
          {overlay}
        </div>
      )}
    </div>
  );

  if (asButton && onButtonClick) {
    return (
      <button onClick={onButtonClick} className="block w-full text-left">
        {content}
      </button>
    );
  }

  if (href) {
    return <Link href={href} className="block">{content}</Link>;
  }

  return <div className="block">{content}</div>;
}
