# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., in `HackerBtn.tsx`), use a `useRef` to directly mutate the DOM's `textContent`, bypassing the React render cycle and preventing layout thrashing, instead of using `useState`.

- When animating element dimensions with Framer Motion based on scroll progress (e.g., `scrollYProgress` from `useScroll`), use hardware-accelerated transforms like `scaleX` instead of `width` to prevent costly layout and paint operations. Additionally, if the progress value maps directly from 0-1 to a property that also accepts 0-1 (like `scaleX`), apply it directly to the style prop and remove redundant `useTransform` hooks. Ensure the element has a fixed base dimension (e.g., `w-full`) for the scale transform.
