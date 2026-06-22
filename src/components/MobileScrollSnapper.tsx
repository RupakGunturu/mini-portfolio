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

export default function ScrollSnapper() {
  const currentIdx = useRef(0);
  const isNavigating = useRef(false);
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    const isDesktop = window.innerWidth > 768;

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

      // Lock navigation long enough for smooth scroll to finish and
      // outlast all momentum wheel events from a single gesture.
      setTimeout(() => { isNavigating.current = false; }, 1200);
    };

    // Keep currentIdx in sync with real scroll position
    let ticking = false;
    let rafId: number | null = null;

    const onScroll = () => {
      if (isNavigating.current || ticking) return;

      // Optimization: Throttles high-frequency scroll events to match screen refresh rate using requestAnimationFrame.
      // Expected Performance Impact: Significantly reduces the frequency of DOM reads (document.getElementById) and state updates during scroll, preventing layout thrashing and freeing up the main thread on mobile devices.
      ticking = true;
      rafId = window.requestAnimationFrame(() => {
        const mid = window.scrollY + window.innerHeight * 0.5;
        let active = 0;
        SECTION_IDS.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= mid) active = i;
        });
        currentIdx.current = active;
        ticking = false;
      });
    };

    // ── Wheel snapper (all viewports) ───────────────────────
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isNavigating.current) return;
      navigateTo(currentIdx.current + (e.deltaY > 0 ? 1 : -1));
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Touch snapper (mobile only) ─────────────────────────
    if (!isDesktop) {
      const onTouchStart = (e: TouchEvent) => {
        touchStartY.current = e.touches[0].clientY;
        touchStartX.current = e.touches[0].clientX;
      };

      const onTouchMove = (e: TouchEvent) => {
        const dy = Math.abs(touchStartY.current - e.touches[0].clientY);
        const dx = Math.abs(touchStartX.current - e.touches[0].clientX);
        if (dy > dx && dy > 10) e.preventDefault();
      };

      const onTouchEnd = (e: TouchEvent) => {
        const dy = touchStartY.current - e.changedTouches[0].clientY;
        const dx = Math.abs(touchStartX.current - e.changedTouches[0].clientX);
        if (Math.abs(dy) < 45 || dx > Math.abs(dy)) return;
        navigateTo(currentIdx.current + (dy > 0 ? 1 : -1));
      };

      document.addEventListener("touchstart", onTouchStart, { passive: true });
      document.addEventListener("touchmove", onTouchMove, { passive: false });
      document.addEventListener("touchend", onTouchEnd, { passive: true });

      return () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("touchstart", onTouchStart);
        document.removeEventListener("touchmove", onTouchMove);
        document.removeEventListener("touchend", onTouchEnd);
      };
    }

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
