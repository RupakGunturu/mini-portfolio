# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.
- To prevent layout thrashing and redundant re-renders on high frequency scroll events, wrap DOM query and positional calculations in  and drop new frames if one is already queued. Furthermore, utilize functional state updates in React to prevent identical sequential state changes from triggering a re-render.
- To prevent layout thrashing and redundant re-renders on high frequency scroll events, wrap DOM query and positional calculations in requestAnimationFrame and drop new frames if one is already queued. Furthermore, utilize functional state updates in React to prevent identical sequential state changes from triggering a re-render.
