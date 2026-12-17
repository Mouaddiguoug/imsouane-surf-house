# Imsouane Surf House

Next.js (App Router, TypeScript) version of the Imsouane Surf House prototype, in English and French.

## Run it

Needs Node 20.9 or newer (`nvm use` picks Node 22).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, every page is static
npm run lint
```

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/(en)/<page>/page.tsx` | English pages: `/`, `/academy`, `/surfrevive`… |
| `src/app/(fr)/fr/<page>/page.tsx` | French pages: `/fr`, `/fr/academy`… |
| `src/components/layout` | Header, mega menu, mobile menu, footer, booking dialog, mobile booking bar |
| `src/components/ui` | Buttons, links, photos, small text elements |
| `src/components/sections` | Page sections: heroes, photo + text, cards, steps, FAQ, photo archive, quotes |
| `src/components/detail` | Blocks for Academy, SurfRevive and Original Stays |
| `src/components/home` | Blocks used on the home page only |
| `src/components/sketches` | Hand-drawn SVG illustrations |
| `src/components/behaviors` | Reveal on scroll, one-section-per-screen scrolling |
| `src/content` | Menu, footer and booking dialog text in both languages |
| `src/styles` | Stylesheets, imported in order by `src/app/globals.css` |

## Good to know

- Page files hold the text and choose the sections. Markup and class names live in the components.
- A text change is made once per language. A layout change is made in the component and reaches both.
- The order of the imports in `globals.css` matters: later files override earlier ones.
- All pages are `noindex` (set in the two root layouts). Remove it before going live.
- `/golden-lines` is an archived page. Nothing links to it, as in the original.
