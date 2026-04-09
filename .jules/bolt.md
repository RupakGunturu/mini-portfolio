# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.

- For Client Components using hooks like `useSearchParams()` in the Next.js App Router, always wrap the component (or its parent invocation) in a `<Suspense>` boundary. Failing to do so can cause the entire page to de-opt to client-side or dynamic rendering at build time, significantly impacting TTFB and preventing static generation.

- Dynamically importing heavy, non-critical client-side components (like `ToastContainer` from `react-toastify`) using `next/dynamic` removes them from the initial JavaScript payload. This significantly improves Time to Interactive (TTI) and reduces the initial bundle size, providing a clear performance win. Note: Omit `{ ssr: false }` to prevent Turbopack build errors; Next.js will still correctly code-split the component.
