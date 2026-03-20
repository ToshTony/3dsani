# SaniBook Homepage

Modern Next.js + Tailwind + React Three Fiber homepage for SaniBook.

## Features

- Fixed transparent navbar that turns solid on scroll
- Dropdown nav menus, mobile menu, animated expanding search input
- Hero section with sanitation-themed background, CTA, floating SaniBook visual, and action chips
- Lazy-loaded 3D Service Chain section using React Three Fiber + Drei
- Interactive pillars with hover/click behavior and dynamic routing to `/service/[name]`
- GSAP camera and entrance animations
- Mobile adaptations for reduced 3D complexity

## Tech

- Next.js (App Router)
- Tailwind CSS
- React Three Fiber / Drei / Three.js
- GSAP
- Lucide icons

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Hero background image is a placeholder remote image URL; replace with your own sanitation media asset.
- If your editor shows unknown `@tailwind` at-rule warnings, install dependencies and ensure Tailwind/PostCSS extensions are enabled.
