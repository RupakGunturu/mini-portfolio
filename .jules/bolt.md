# Bolt's Journal

This file tracks critical learnings and performance insights for the project.

## Initial Setup
- Project is a Next.js application.
- Uses Tailwind CSS.
- Uses Lucide React for icons.

## Performance Optimizations
- **Hero Image (LCP)**:
    - Problem: `HeroImage` was loading eagerly with `width={3000}` even on mobile where it is hidden (`max-lg:hidden`).
    - Solution: Added `sizes="(max-width: 975px) 1px, 50vw"` to tell the browser to download a tiny image on mobile. Removed explicit `width`/`height` to use intrinsic size of the static import. Removed redundant `loading="eager"` (implied by `priority`).
    - Impact: Significant bandwidth savings on mobile devices.
