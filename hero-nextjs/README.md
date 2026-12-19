# ikram Hero — Next.js App Router

The hero section of the ikram website, unchanged: layout, colors, the 3D phones (Apple Wallet + Google Wallet), the stamp-by-stamp animation, the celebration and confetti when the card is full, the gold coins, stars and dust, and the pointer-follow tilt. 7 languages, dark and light theme, mobile layout.

## Files

```
components/hero/
  HeroSection.tsx   the component ("use client")
  hero.data.ts      all texts (7 languages), asset paths, default links, animation timing
  hero.scene.ts     the three.js 3D scene (loaded on the client only)
  hero.css          isolated styles, all scoped under .ikh (does not touch html/body/globals.css)
public/hero/
  ik.png            "ik" stamp mark (stamps + gold coins)
  wm-reverse.png    white ikram wordmark (Apple Wallet card)
app/page.tsx        usage example
```

Copy `components/hero` and `public/hero` into your project at the same paths.

## Libraries

| Package | Version | Why |
|---|---|---|
| `three` | **0.128.0** (exact) | the 3D scene. Pinned on purpose: the site uses three.js r128, and newer versions changed color and light units, so the scene would look different. |
| `@types/three` | 0.128.0 (dev) | TypeScript types for the same version |
| `next` | 13.4+ (tested on 16.x) | App Router, `next/font`, `next/link` |
| `react` | 18+ (tested on 19.x) | |

No framer-motion and no icon library: the animation runs in three.js + canvas.

```bash
npm install three@0.128.0
npm install -D @types/three@0.128.0
```

Fonts (Readex Pro + Montserrat) are loaded inside `HeroSection.tsx` with `next/font/google`. Nothing to install.

## Usage

```tsx
// app/page.tsx
import HeroSection from '@/components/hero/HeroSection';

export default function Page() {
  return (
    <main>
      <HeroSection
        locale="ar"                    // 'ar' | 'tr' | 'en' | 'es' | 'az' | 'ru' | 'fr'
        theme="dark"                   // 'dark' | 'light'
        primaryHref="/signup"          // gold button
        secondaryHref="/login"         // ghost button
      />
    </main>
  );
}
```

`@/` is the default Next.js alias. If your project has no alias, use a relative import.

### Props

| Prop | Type | Default | |
|---|---|---|---|
| `locale` | `'ar' \| 'tr' \| 'en' \| 'es' \| 'az' \| 'ru' \| 'fr'` | `'ar'` | text + direction (rtl/ltr), also repaints the phone screens |
| `theme` | `'dark' \| 'light'` | `'dark'` | |
| `primaryHref` | `string` | `'/demo'` | gold button |
| `secondaryHref` | `string` | `'#how-it-works'` | ghost button |
| `primaryLabel` / `secondaryLabel` | `string` | from `hero.data.ts` | override button text |
| `onPrimaryClick` / `onSecondaryClick` | `MouseEventHandler` | — | analytics, modal… |
| `copy` | `Partial<HeroCopy>` | — | override any text for the current locale |
| `fadeTo` | `string` (CSS color) | `#2A0E1A` dark / `#FFF9ED` light | color the bottom of the hero fades into: set it to your next section's background |
| `id` / `className` | `string` | `'top'` / — | on the `<section>` |

### Editing

- **Texts:** `hero.data.ts` → `HERO_COPY` (page text) and `HERO_CARD` (text on the phones).
- **Default links:** `HERO_DEFAULT_LINKS` in `hero.data.ts`.
- **Animation speed:** `HERO_TIMING` in `hero.data.ts` (seconds per stamp, hold time, pointer smoothing).
- **Colors:** the `--ikh-*` tokens at the top of `hero.css`.

## Behaviour kept from the site

- Phones follow the pointer (tilt) and float; coins spin, stars turn, gold dust rises.
- One stamp every 0.75 s with a pop; at 8/8 a celebration on both screens + confetti + light flash, then it restarts.
- The animation pauses when the hero is off-screen (IntersectionObserver).
- `prefers-reduced-motion`: a still frame with 7/8 stamps.
- No WebGL: falls back to the two screens as flat images.
- Desktop: text and phones side by side. ≤ 860 px: one column. ≤ 560 px (phones, 375 px): text first, phones under it.
- The component cleans up the WebGL context, observers and listeners on unmount.
