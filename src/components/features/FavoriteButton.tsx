"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { useEffect, useState } from "react";

interface FavoriteButtonProps {
  id: string;
  type?: "tool" | "cheat-sheet" | "game";
  size?: "sm" | "md";
}

export default function FavoriteButton({ id, type = "tool", size = "sm" }: FavoriteButtonProps) {
  const { toggle, check, loaded } = useFavorites();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (loaded) setActive(check(id, type));
  }, [loaded, check, id, type]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggle(id, type);
    setActive(added);
  };

  const sizeClasses = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses} flex items-center justify-center rounded-full border transition-all ${
        active
          ? "border-red-500/30 bg-red-500/10 text-red-500"
          : "border-border/60 text-muted-foreground/60 hover:border-red-500/30 hover:text-red-500"
      }`}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart className={`${iconSize} ${active ? "fill-current" : ""}`} />
    </button>
  );
}
