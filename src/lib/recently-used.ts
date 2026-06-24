const RECENTLY_KEY = "portfolio-recently-used";
const MAX_RECENT = 10;

export interface RecentlyUsedItem {
  id: string;
  type: "tool" | "cheat-sheet" | "game";
  visitedAt: number;
}

export function getRecentlyUsed(): RecentlyUsedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(RECENTLY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addRecentlyUsed(id: string, type: RecentlyUsedItem["type"]): void {
  const recent = getRecentlyUsed().filter((r) => !(r.id === id && r.type === type));
  recent.unshift({ id, type, visitedAt: Date.now() });
  const trimmed = recent.slice(0, MAX_RECENT);
  localStorage.setItem(RECENTLY_KEY, JSON.stringify(trimmed));
}

export function clearRecentlyUsed(): void {
  localStorage.removeItem(RECENTLY_KEY);
}
