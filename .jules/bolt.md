# Bolt's Journal

## Critical Learnings

### Next.js Image Optimization
- **Conditional Loading**: When an image is hidden via CSS (e.g., `max-lg:hidden`) but rendered in React, `next/image` still generates a `srcset`. To prevent downloading large images on hidden viewports, use the `sizes` prop with a minimal width (e.g., `(max-width: 1023px) 1px, 50vw`). This forces the browser to pick the smallest available image from `srcset`.
- **Static Imports**: For statically imported images, omitting `width` and `height` props allows Next.js to use the intrinsic dimensions, preventing aspect ratio distortion and removing magic numbers.

### Next.js Configuration
- **Deprecated Config**: The `eslint` configuration block in `next.config.js` is no longer supported in Next.js 16. It should be removed.
