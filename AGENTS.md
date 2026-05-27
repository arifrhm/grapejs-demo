# AGENTS.md

## GrapesJS Integration Constraint

**Critical:** All GrapesJS editor components must be loaded with `ssr: false` in Next.js using `next/dynamic`:

```tsx
const GrapesEditor = dynamic(
  () => import('@/components/GrapesEditor'),
  { ssr: false }
);
```

GrapesJS depends on browser-only APIs (`window`, `document`) and will fail with "window is not defined" error if rendered server-side.

All editor components must be in files with `"use client"` directive.