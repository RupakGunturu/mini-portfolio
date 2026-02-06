# Bolt's Journal

## Critical Learnings

- **Responsive Image Optimization**: For images that are hidden on mobile using CSS (e.g., `display: none` or Tailwind's `hidden` class) but are eager loaded, using the `sizes` prop with a `1px` value for the hidden breakpoint (e.g., `(max-width: 976px) 1px, 50vw`) effectively prevents the browser from downloading the full-size image, significantly saving bandwidth on mobile devices.
