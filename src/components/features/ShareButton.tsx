"use client";
import { Share2, Check } from "lucide-react";
import { useState } from "react";

interface ShareButtonProps {
  url?: string;
  title?: string;
  size?: "sm" | "md";
}

export default function ShareButton({ url, title, size = "sm" }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = url || window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: title || document.title, url: shareUrl });
      } catch {}
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sizeClasses = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <button
      onClick={handleShare}
      className={`${sizeClasses} flex items-center justify-center rounded-full border border-border/60 text-muted-foreground/60 hover:border-[hsl(var(--primary-sky))]/30 hover:text-[hsl(var(--primary-sky))] transition-all`}
      aria-label="Share"
    >
      {copied ? <Check className={`${iconSize} text-green-500`} /> : <Share2 className={iconSize} />}
    </button>
  );
}
