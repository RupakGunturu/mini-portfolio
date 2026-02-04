# Bolt's Journal

## Critical Learnings
- The project uses Next.js with Tailwind CSS and Framer Motion.
- `src/components/HeroImage.tsx` contained a large unoptimized image usage (width/height 3000 and missing sizes).
- Optimizing `sizes` for images hidden on mobile (`max-lg:hidden`) using `1px` can save significant bandwidth.
