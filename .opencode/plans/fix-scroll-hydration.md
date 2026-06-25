# Fix: `useScroll` container ref hydration timing

## Problem

`useScroll()` defaults to `useLayoutEffect`, firing synchronously before paint. Since 7 child components receive the scroll container ref via Context from a *parent* (`MainScrollContainer`), the ref isn't attached to the DOM yet when these hooks run. This causes:

- "ref is not yet hydrated" warning
- `scrollYProgress` defaults to 0 at startup
- Parallax transforms produce incorrect values (snapping, delayed animations)
- Secondary "container needs non-static position" warning

## Fix

Add `layoutEffect: false` to every `useScroll({ container: ... })` call. This uses a regular `useEffect` instead, running **after** paint when the parent's ref is hydrated.

## Files to edit (7 files)

### 1. `src/components/ScrollProgress.tsx` (line 7)

```ts
// Before:
const { scrollYProgress } = useScroll({ container: containerRef ?? undefined });

// After:
const { scrollYProgress } = useScroll({ container: containerRef ?? undefined, layoutEffect: false });
```

### 2. `src/components/sections/HeroSection.tsx` (lines 14-18)

```ts
// Before:
const { scrollYProgress } = useScroll({
  container: containerRef ?? undefined,
  target: ref,
  offset: ["start start", "end start"],
});

// After:
const { scrollYProgress } = useScroll({
  container: containerRef ?? undefined,
  target: ref,
  offset: ["start start", "end start"],
  layoutEffect: false,
});
```

### 3. `src/components/sections/AboutSection.tsx` (lines 11-15)
Same change as HeroSection — add `layoutEffect: false` to the `useScroll` options object.

### 4. `src/components/sections/SkillsSection.tsx` (lines 17-21)
Same change.

### 5. `src/components/sections/EducationSection.tsx` (lines 10-14)
Same change.

### 6. `src/components/sections/ProjectsSection.tsx` (lines 29-33)
Same change (target is `sectionRef` instead of `ref`).

### 7. `src/components/sections/ContactSection.tsx` (lines 11-15)
Same change.

## Verification

After applying, run `npm run dev` and check:

1. The console warnings are gone
2. Home page parallax/scroll animations work smoothly (no snapping, correct positions)
3. Scroll progress bar tracks correctly
