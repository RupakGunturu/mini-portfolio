# Bolt's Journal

## Critical Learnings

- **Next.js Image Optimization**: When using static imports for `next/image`, explicit `width` and `height` props are often redundant as Next.js automatically determines intrinsic dimensions. Removing them can prevent accidental distortion if the aspect ratio doesn't match.
- **Responsive Images with `sizes`**: For images that are hidden on specific breakpoints (e.g., mobile), setting the `sizes` prop to `1px` for that breakpoint (e.g., `(max-width: 768px) 1px, 50vw`) effectively prevents the browser from downloading a large image, saving significant bandwidth and improving LCP on mobile devices.
