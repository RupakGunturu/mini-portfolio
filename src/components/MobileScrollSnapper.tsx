"use client";
import { useEffect, useRef } from "react";

const SECTION_IDS = [
  "section-hero",
  "section-about",
  "section-skills",
  "section-education",
  "section-projects",
  "section-contact",
];

export default function MobileScrollSnapper() {
  const currentIdx = useRef(0);
  const isNavigating = useRef(false);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);

  // Optimization: Throttle scroll updates to one per animation frame to prevent unnecessary layout recalculations and DOM reads on every tick.
  // Impact: Reduces CPU usage and jank during fast scrolling.
  const scrollFrameId = useRef<number | null>(null);

  useEffect(() => {
    // Only activate on phones / small tablets
    if (window.innerWidth > 768) return;

    const navigateTo = (idx: number) => {
      if (idx < 0 || idx >= SECTION_IDS.length || isNavigating.current) return;
      const el = document.getElementById(SECTION_IDS[idx]);
      if (!el) return;

      isNavigating.current = true;
      currentIdx.current = idx;

      // Snap hero to its very start (opacity=1 there),
      // all other sections to 25 % depth so scroll-driven
      // entrance animations have already reached full opacity.
      const offset = idx === 0 ? 0 : el.offsetHeight * 0.25;
      window.scrollTo({ top: el.offsetTop + offset, behavior: "smooth" });

      setTimeout(() => { isNavigating.current = false; }, 900);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    };

    const onTouchMove = (e: TouchEvent) => {
      const dy = Math.abs(touchStartY.current - e.touches[0].clientY);
      const dx = Math.abs(touchStartX.current - e.touches[0].clientX);
      // Prevent native scroll only for clearly vertical swipes
      if (dy > dx && dy > 10) e.preventDefault();
    };

    const onTouchEnd = (e: TouchEvent) => {
      const dy = touchStartY.current - e.changedTouches[0].clientY;
      const dx = Math.abs(touchStartX.current - e.changedTouches[0].clientX);
      // Ignore tiny or mostly-horizontal swipes
      if (Math.abs(dy) < 45 || dx > Math.abs(dy)) return;
      navigateTo(currentIdx.current + (dy > 0 ? 1 : -1));
    };

    // Keep currentIdx in sync with real scroll position
    const updateScroll = () => {
      if (isNavigating.current) {
        scrollFrameId.current = null;
        return;
      }
      const mid = window.scrollY + window.innerHeight * 0.5;
      let active = 0;
      SECTION_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) active = i;
      });
      currentIdx.current = active;
      scrollFrameId.current = null;
    };

    const onScroll = () => {
      if (scrollFrameId.current === null) {
        scrollFrameId.current = requestAnimationFrame(updateScroll);
      }
    };

    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      if (scrollFrameId.current !== null) {
        cancelAnimationFrame(scrollFrameId.current);
      }
    };
  }, []);

  return null;
}
