"use client";
import { useState, useEffect, useCallback } from "react";
import { getFavorites, toggleFavorite, isFavorite, FavoriteItem } from "@/lib/favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFavorites(getFavorites());
    setLoaded(true);
  }, []);

  const toggle = useCallback((id: string, type: FavoriteItem["type"]) => {
    const added = toggleFavorite(id, type);
    setFavorites(getFavorites());
    return added;
  }, []);

  const check = useCallback((id: string, type: FavoriteItem["type"]) => {
    return isFavorite(id, type);
  }, []);

  return { favorites, toggle, check, loaded };
}
