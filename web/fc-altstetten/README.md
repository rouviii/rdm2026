# FC Altstetten — Landing Page

A responsive landing page for FC Altstetten (Zürich, est. 1919), built with React,
TypeScript, Vite, Tailwind CSS and **react-three-fiber**.

## Highlights

- **3D hero scene** (`src/three/PitchScene.tsx`): an angled, bird's-eye football
  pitch rendered with react-three-fiber — mowed-stripe turf texture drawn on a
  canvas, regulation pitch markings, corner floodlights with bloom, subtle
  particles, and a slow breathing camera drift. The club crest sits centered in
  front of it.
- **Club crest** (`src/components/Logo.tsx`): drawn as an SVG component (not a
  raster asset) inspired by FC Altstetten's green/white identity, so it stays
  crisp at any size.
- Fully responsive: mobile nav with an animated full-screen menu, fluid type
  and spacing, and a capped/scaled 3D canvas for phones.
- Sections: Hero, Verein (about/stats), Team, Spielplan (fixtures/results),
  News, Sponsoren, Kontakt (form), Footer.

## Stack

- React 19 + TypeScript, Vite
- Tailwind CSS v4 (`@theme` tokens define the green palette in `src/index.css`)
- `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- `framer-motion` for section/menu transitions

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Notes

- Club colors (green/white) and founding year (1919) are the club's real
  values; the crest, copy, fixtures, news and sponsor names are placeholder
  content to be swapped for the club's actual logo/assets and data.
- The 3D scene is capped to a max device pixel ratio of 1.75 and uses fog +
  bloom sparingly to stay smooth on mobile GPUs.
