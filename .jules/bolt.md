# Bolt's Learnings

## Critical Learnings

- **Next.js Image Optimization**: For images hidden on specific breakpoints (e.g., `max-lg:hidden`), using the `sizes` attribute with a minimal width (e.g., `(max-width: 975px) 1px`) effectively prevents the browser from downloading the full-size image, significantly improving LCP on mobile.
- **Intrinsic Dimensions**: Statically imported images in Next.js automatically provide intrinsic `width` and `height`, so explicit props are redundant unless overriding dimensions is necessary.
- **Tailwind Breakpoints**: Standard Tailwind breakpoints use `min-width`. A class like `max-lg:hidden` applies up to `lg - 1px`. Therefore, `sizes` media queries should align with `(max-width: breakpoint - 1)`.
