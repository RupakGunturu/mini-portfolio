# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- To optimize high-frequency text scrambling animations (e.g., in `HackerBtn.tsx`), use a `useRef` to directly mutate the DOM's `textContent`, bypassing the React render cycle and preventing layout thrashing, instead of using `useState`.

- When animating element dimensions with Framer Motion that are tied to scroll progress, prefer animating `scaleX` or `scaleY` over `width` or `height`. This avoids triggering layout thrashing and costly browser paint operations by relying on hardware-accelerated composition. Combine with fixed base dimensions (`w-full`) and CSS transform origins (`origin-left`) for identical visual results but significantly improved performance.
- React Hooks (like `useRef`) must be called at the top level of a functional component. Never call them inside callbacks, loops, nested functions, or inside `useEffect`, as this violates `react-hooks/rules-of-hooks` and causes linting errors.
- To optimize frequent scroll event listeners (like scroll-spies), wrap the execution logic in `window.requestAnimationFrame` to prevent layout thrashing. Perform fast reads (like `document.getElementById`) directly inside the `requestAnimationFrame` block to ensure accurate readings synchronized with the frame render.
- To adhere to the Specificity Rule in execution plans, ensure that instructions for minor code additions explicitly mandate *both* adding explanatory comments and documenting the expected performance impact within the exact same step that uses the file editing tool (e.g., `replace_with_git_merge_diff`).
