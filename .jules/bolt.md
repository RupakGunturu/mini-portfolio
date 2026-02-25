# Bolt's Journal

## Learnings

- For images hidden on specific breakpoints (e.g., `max-lg:hidden`), use the `sizes` prop with a `1px` value for that breakpoint (e.g., `(max-width: 975px) 1px, 50vw`) to prevent unnecessary large image downloads on mobile devices.
- Wrapping client components that use `useSearchParams` (like `ToastHandler`) in a `Suspense` boundary allows the parent Server Component to remain statically generated (SSG) instead of de-opting to dynamic rendering.
