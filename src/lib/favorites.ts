const FAVORITES_KEY = "portfolio-favorites";
const MAX_FAVORITES = 50;

export interface FavoriteItem {
  id: string;
  type: "tool" | "cheat-sheet" | "game";
  addedAt: number;
}

export function getFavorites(): FavoriteItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addFavorite(id: string, type: FavoriteItem["type"]): boolean {
  const favorites = getFavorites();
  if (favorites.some((f) => f.id === id && f.type === type)) return false;
  if (favorites.length >= MAX_FAVORITES) return false;
  favorites.push({ id, type, addedAt: Date.now() });
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  return true;
}

export function removeFavorite(id: string, type: FavoriteItem["type"]): void {
  const favorites = getFavorites().filter((f) => !(f.id === id && f.type === type));
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(id: string, type: FavoriteItem["type"]): boolean {
  return getFavorites().some((f) => f.id === id && f.type === type);
}

export function toggleFavorite(id: string, type: FavoriteItem["type"]): boolean {
  if (isFavorite(id, type)) {
    removeFavorite(id, type);
    return false;
  } else {
    return addFavorite(id, type);
  }
}
