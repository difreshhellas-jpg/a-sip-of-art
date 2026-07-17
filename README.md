# A Sip of Art

A cinematic single-page museum experience for three beverage sub-brands — **Dalí Coffee**
(Surrealism), **Teacasso** (Cubism / brutalist), and **Michaelangelo** (Renaissance).

## Stack

- React + Vite + TypeScript
- GSAP + ScrollTrigger (scroll choreography), Draggable (carousels)
- Lenis smooth scroll, wired to GSAP's ticker
- `ogl` for the opening's WebGL liquid-distortion pass (with an automatic CSS/SVG
  fallback for reduced-motion, low-power, and mobile)
- Tailwind v4 (used pragmatically alongside hand-written CSS)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## What to look at first

The **opening** plays a cinematic intro video on a black screen, then zooms/dissolves forward
into the hero, where **"A Sip of Art" reveals with a per-character fade-in-blur** (the shadcn
`TextReveal` component). The subtitle and three world frames (each holding that brand's **muse**)
rise in after. Behind the hero, the three **ambient loop videos** form a background that
crossfades toward whichever world the cursor is nearest, with a parallax lag. Scroll / click /
any key skips the intro; a `sessionStorage` flag skips it for repeat visits in a session.

Other interactions worth a look:
- **About** — move the mouse across the section; the muse backdrop crossfades between worlds with
  a parallax lag, and the section closes on a **gallery wall of the three master logos** (§4.7).
- **Wayfinding nav** — hovering a room name previews that world's muse (§5.1).

## Component integration notes (shadcn `TextReveal`)

- The `@/` path alias is configured (`tsconfig.app.json` `paths` + `vite.config.ts` `resolve.alias`).
- `cn()` lives at `src/lib/utils.ts` (clsx + tailwind-merge); components go in `src/components/ui/`.
- `TextReveal` (`src/components/ui/text-reveal.tsx`) keeps the original props/presets but is
  **ported from Framer Motion to GSAP** — `motion/react` throws duplicate-React "Invalid hook call"
  errors under this Vite 8 (rolldown) + React 19.2 toolchain, and GSAP already powers the site.
- **GSAP `CSSPlugin` is registered explicitly** in `src/lib/gsapSetup.ts` — the rolldown build
  tree-shakes it out otherwise, which silently breaks every `autoAlpha`/opacity animation.

## Structure

```
src/
├── content.ts                 # all copy + product data (no CMS)
├── components/
│   ├── opening/               # video intro → zoom → hero (TextReveal title, muse frames, video bg)
│   ├── worlds/                # Dalí / Teacasso / Michaelangelo world sections
│   ├── carousel/              # shared ProductCarousel + GlowCard media treatments
│   ├── ui/                    # spotlight-card (GlowCard) + text-reveal (shadcn component)
│   ├── about/ · process/ · footer/ · nav/ · icons/
├── lib/                       # gsap setup (+CSSPlugin), lenis, motion detection, utils (cn)
└── styles/                    # tokens.css (palette + type scale) + global.css
```

## Known placeholder

The asset package (both drops) ships muse illustrations for Teacasso and Michaelangelo but
**not** for the Dalí world. `components/about/DaliMuse.tsx` is a hand-authored SVG in the brand's
collage register standing in for it — used in the About gallery, the mouse-driven backdrop, and
the wayfinding preview. Replace with real commissioned art when available (brief §4.7).

All other imagery — three world plates, all Dalí/Teacasso/Michaelangelo product photography, the
two real muses, marble/canvas textures, the three master logos, and the manifesto poster — is the
real commissioned art from `sip-of-art-assets`.
