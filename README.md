# ikram

Website and brand files for **ikram**: a digital loyalty stamp card that lives in Apple Wallet and Google Wallet. No app, no change to the payment system.

## What's in this repository

| Folder | What it is |
|---|---|
| [`website/`](website/) | The full one-page website (`index.html` + `assets/`). Static HTML, CSS and JS, 7 languages (ar, tr, en, es, az, ru, fr), dark and light theme, mobile-ready. |
| [`hero-nextjs/`](hero-nextjs/) | The hero section as a standalone **Next.js App Router** component, with the 3D phones (three.js), the stamp animation and props for the CTA links. See its [README](hero-nextjs/README.md). |
| [`design-handoff/`](design-handoff/) | Brand handoff: logos (SVG/PNG), app icons, QR table tent, Apple Wallet mockup, OG image, brand sheet, UI kit, design tokens and brand guidelines. See its [README](design-handoff/README.md). |

## Add it to another project

Read **[INTEGRATION.md](INTEGRATION.md)** (Arabic, with a ready prompt for Antigravity). It shows how to add the site to a Next.js, React or static project without changing the design or animations.

## Run the website

No build step. Open `website/index.html` in a browser, or serve the folder:

```bash
npx serve website
```

The 3D hero loads three.js r128 from cdnjs, so it needs an internet connection.

## Use the hero in Next.js

```bash
npm install three@0.128.0
npm install -D @types/three@0.128.0
```

Copy `hero-nextjs/components/hero` and `hero-nextjs/public/hero` into your project, then:

```tsx
import HeroSection from '@/components/hero/HeroSection';

<HeroSection locale="ar" theme="dark" primaryHref="/signup" secondaryHref="/login" />
```

## Brand

| Token | Value |
|---|---|
| Plum | `#571D35` |
| Gold | `#DC9851` |
| Cream | `#FFF9ED` |
| Ink | `#2A0E1A` |
| Fonts | Readex Pro (Arabic), Montserrat (Latin) |

## Contact

info@ikramkart.com · Instagram [@ikramwolet](https://instagram.com/ikramwolet)

© 2026 ikram · AY Ajans. All rights reserved. Client logos in `website/assets/clients/` belong to their owners.
