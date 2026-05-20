# JAS Studios — Website

A premium, cinematic creative-agency website for **JAS Studios** (Chennai, India).
Built with Next.js, Tailwind, Framer Motion, GSAP, and Lenis — fully editable
through a single content config.

---

## Stack

- **Next.js 14** (App Router)
- **React 18 + TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for component-level animations
- **Lenis** for smooth, buttery page scrolling
- **GSAP** is included for any future ScrollTrigger work

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

To build for production:

```bash
npm run build
npm start
```

---

## Editing content

**All editable copy, images, services, projects, testimonials, navigation,
footer, and contact details live in one file:**

```
content/site.ts
```

Examples of what you can change there without touching components:

- Brand name, tagline, location, email, phone
- Hero headline + sub copy
- Services list (add / remove / reorder)
- Projects (cover image, title, year, category)
- Process steps
- Studio "frames" (collage images + captions)
- Testimonials
- Navigation links
- Footer columns + legal links
- Loader name + tagline

Image URLs use [picsum.photos](https://picsum.photos) seeds by default —
swap to your own asset URLs (S3, Cloudinary, `/public` paths, etc.) when
real assets are ready. The `next.config.mjs` already allows the common
image hosts; add yours under `images.remotePatterns`.

## File structure

```
app/
  layout.tsx          # Root layout, fonts, metadata
  page.tsx            # Home — composes all sections
  globals.css         # Tailwind base + reusable utilities

components/
  Loader.tsx
  Navigation.tsx
  Footer.tsx
  providers/
    SmoothScroll.tsx  # Lenis wrapper
    Cursor.tsx        # Custom cursor (desktop only)
  ui/
    RevealText.tsx    # Word-by-word reveal + blur reveal
    Marquee.tsx
    MagneticButton.tsx
  sections/
    Hero.tsx
    About.tsx
    Services.tsx
    Portfolio.tsx     # Horizontal sticky scroll
    Process.tsx       # Sticky steps
    Studio.tsx        # Parallax collage
    Testimonials.tsx  # Carousel
    CTA.tsx

content/
  site.ts             # ← Edit me
```

## Animation system

| Pattern              | Where                                |
| -------------------- | ------------------------------------ |
| Smooth scroll        | `SmoothScroll.tsx` (Lenis)           |
| Page-load loader     | `Loader.tsx`                         |
| Word-by-word reveal  | `RevealText`                         |
| Blur reveal          | `RevealBlur`                         |
| Magnetic buttons     | `MagneticButton.tsx`                 |
| Custom cursor        | `Cursor.tsx`                         |
| Marquee              | `Marquee.tsx` + Tailwind keyframes   |
| Sticky horizontal    | `sections/Portfolio.tsx`             |
| Sticky vertical rail | `sections/Process.tsx`               |
| Layered parallax     | `sections/Studio.tsx`, `Hero`, `CTA` |

All easings come from a tight cinematic palette
(`cubic-bezier(0.22, 1, 0.36, 1)` and friends), defined in
`tailwind.config.ts` and `globals.css`.

## Notes

- The custom cursor disables itself on touch devices automatically.
- All animations respect `prefers-reduced-motion` where applicable.
- Image hosts are allowlisted in `next.config.mjs` — extend as needed.
- The site is server-rendered; sections are client components only where
  they need motion or interactivity.

---

© JAS Studios. All rights reserved.
