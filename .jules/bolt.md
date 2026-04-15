# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., `requestAnimationFrame` running at 60fps), replace `useState` with a `useRef` to directly mutate the DOM element's `textContent`. This bypasses React's render cycle completely, eliminating layout thrashing and unnecessary re-renders.
