# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., in `HackerBtn.tsx`), use a `useRef` to directly mutate the DOM's `textContent`, bypassing the React render cycle and preventing layout thrashing, instead of using `useState`.

- To optimize frequent scroll event listeners (like scroll-spies), wrap the execution logic in `window.requestAnimationFrame` to prevent layout thrashing and throttle the event frequency. Ensure the animation frame is cancelled in the cleanup function to prevent memory leaks and state updates on unmounted components. Use functional state updates (`setX(prev => prev !== new ? new : prev)`) to avoid redundant re-renders.
