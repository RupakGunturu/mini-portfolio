# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., in `HackerBtn.tsx`), use a `useRef` to directly mutate the DOM's `textContent`, bypassing the React render cycle and preventing layout thrashing, instead of using `useState`.

- When animating element dimensions with Framer Motion that are tied to scroll progress, prefer animating `scaleX` or `scaleY` over `width` or `height`. This avoids triggering layout thrashing and costly browser paint operations by relying on hardware-accelerated composition. Combine with fixed base dimensions (`w-full`) and CSS transform origins (`origin-left`) for identical visual results but significantly improved performance.
\n- To optimize frequent scroll event listeners (like scroll-spies), wrap the execution logic in `window.requestAnimationFrame` to prevent layout thrashing. Implement a scroll-throttling pattern using a `ticking` boolean flag to prevent queuing multiple callbacks in a single frame, and store the rAF ID to clear it on unmount. Avoid caching DOM queries (e.g., `document.getElementById`) outside the event handler, as it saves only microscopic amounts of performance but can be fragile if DOM nodes change; instead, perform fast reads directly inside the `requestAnimationFrame` block.

- In Framer Motion (v10+), passing a `MotionValue` (like `useTransform` output) directly as a child to a `motion` component (e.g., `<motion.span>{motionValue}</motion.span>`) updates the DOM text directly without triggering React render cycles, providing a massive performance optimization for frequent updates like scroll counters.

- When replacing a layout-based `width` or `height` animation with a hardware-accelerated `scaleX` or `scaleY` in Framer Motion, ensure the element has a fixed base dimension applied (e.g., `w-full` or `h-full`) so the scale transform has a proper reference size. When doing this on elements that are conditionally centered using `mx-auto` (e.g., `max-lg:mx-auto`), apply the corresponding transform origin utility (e.g., `max-lg:origin-center`) to ensure the animation correctly expands from the center, matching the original visual behavior.
