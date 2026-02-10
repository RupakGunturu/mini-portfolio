# Bolt's Journal

## Critical Learnings

- **Next.js Image Optimization**: For images hidden on mobile using CSS (e.g., `display: none`), using the `sizes` prop with a `1px` width for the hidden breakpoint (e.g., `(max-width: 976px) 1px, 50vw`) forces Next.js to generate and the browser to download a tiny placeholder image instead of the full-size one. This significantly reduces LCP and bandwidth usage on mobile devices.
- **Static Imports**: When using static imports for images in Next.js (`import logo from ...`), omitting `width` and `height` props allows Next.js to use the intrinsic dimensions of the image, preventing aspect ratio distortion if the original image is not square.
