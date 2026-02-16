# Bolt's Journal

## Critical Learnings

- **Next.js Image Optimization**: For images that are hidden on specific breakpoints (e.g., mobile), using the `sizes` prop with a `1px` width for that breakpoint (e.g., `(max-width: 768px) 1px, 50vw`) prevents the browser from downloading large images unnecessarily, saving significant bandwidth.
- **Static Imports**: When using static imports with `next/image`, explicit `width` and `height` props are redundant and can be removed to rely on the intrinsic dimensions of the image, ensuring correct aspect ratio.
- **Dependency Management**: Be cautious with `npm install` in CI/CD environments; ensure `package-lock.json` is not accidentally modified if only installation is intended.
