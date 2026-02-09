# Bolt's Journal

## Critical Learnings

- **Next.js Image Optimization**: For images hidden on mobile using CSS (e.g., `display: none` via Tailwind classes like `max-lg:hidden`), use the `sizes` prop to specify a minimal width (e.g., `1px`) for that breakpoint. This prevents the browser from downloading the full-size image, saving significant bandwidth.
  - Example: `sizes="(max-width: 976px) 1px, 50vw"`
- **Next.js Config**: The `eslint` key in `next.config.js` is deprecated in Next.js 16.1.1 and causes build warnings. It should be removed or updated.
