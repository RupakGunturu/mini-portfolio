"use client";
import { useState, useEffect, useCallback } from "react";
import { getRecentlyUsed, addRecentlyUsed, RecentlyUsedItem } from "@/lib/recently-used";

export function useRecentlyUsed() {
  const [recent, setRecent] = useState<RecentlyUsedItem[]>([]);

  useEffect(() => {
    setRecent(getRecentlyUsed());
  }, []);

  const track = useCallback((id: string, type: RecentlyUsedItem["type"]) => {
    addRecentlyUsed(id, type);
    setRecent(getRecentlyUsed());
  }, []);

  return { recent, track };
}
