# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., in `HackerBtn.tsx`), use a `useRef` to directly mutate the DOM's `textContent`, bypassing the React render cycle and preventing layout thrashing, instead of using `useState`.

- When animating element dimensions with Framer Motion, prefer animating `scaleX` or `scaleY` over `width` or `height` to avoid layout thrashing and costly paint operations, relying instead on hardware-accelerated composition. For progress bars linked to `useScroll`, directly use the 0-1 mapped values in the component `style` via `scaleX: scrollYProgress` alongside a 100% width basis (e.g. `w-full`), which entirely eliminates the overhead of calculating intermediate percentages via `useTransform`.
