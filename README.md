# Anitha Krishna — Developer Portfolio

Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion (Framer Motion) · Lucide

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

Requires Node 20+. The site uses the system Times New Roman font stack.

## Before you publish

1. **Contact details:** set `email` and the `socials` links in `src/lib/site.ts`. They are placeholders for now (`hello@example.com` and platform home pages), so no link on the site is dead.
2. **Site URL:** set `NEXT_PUBLIC_SITE_URL` (e.g. `https://siri.dev`) so Open Graph images resolve.
3. **Project copy:** edit the five concept studies in `src/lib/projects.ts`. They are labelled as self-initiated concepts everywhere they appear.

## The background film

`public/media/` contains the only video asset, reused across the site:

| File | What it is |
|---|---|
| `anitha-greeting.mp4` | Supplied portrait background video, 720×1280, 8 s |
| `anitha-poster.jpg` | Poster and playback-failure fallback |
| `anitha-final.jpg` | Contact poster, project still and Open Graph image |

`src/components/ui/CinematicVideo.tsx` is the reusable player. It is autoplay, muted, playsInline and looped. It only plays while on screen, falls back to the poster on error, pauses by default for `prefers-reduced-motion`, and has an accessible pause/play control on the hero. Each section uses it with its own crop:

- **Hero:** full-height and graded into the charcoal page. On desktop she stands right of centre with the copy in the negative space; on phones she takes the top ~60% and the copy sits beneath her face.
- **About:** a 4:5 portrait "frame study" with an upward unmask and parallax drift.
- **Contact:** a letterboxed callback using the same background film.
- **Work:** the Monochrome concept uses her final frame as a greyscale editorial still.

## Architecture

```
src/
  app/
    layout.tsx            fonts, metadata, pre-paint `.js` flag
    page.tsx              Hero → Work → About → Skills → Process → Contact
    work/[slug]/page.tsx  statically generated project pages (dynamicParams = false)
    work/template.tsx     Motion page-enter transition
    not-found.tsx, icon.svg, globals.css (design tokens)
  components/
    sections/             Hero, Work, About, Skills, Process, Contact
    ui/                   CinematicVideo, Button, ProjectVisual (SVG key art)
    SiteNav, SiteFooter, SiteShell, Providers, ProjectDetail
  lib/
    site.ts               brand copy, contact, nav, film sources
    projects.ts           concept project data
    gsap.ts               plugin registration + useScopedGsap (auto-cleanup)
```

### Motion rules

- **GSAP / ScrollTrigger** drives scroll and timeline work: the hero aperture reveal, the letter and line mask reveals, parallax, the pinned horizontal Work showcase, image scaling, the Process rail and the footer entrance. Each section registers its animations in `gsap.matchMedia` through `useScopedGsap`, so everything is reverted on unmount.
- **Motion** drives component-level interaction: the nav hide/reveal, the mobile menu, button and card hovers, the copy-email feedback and page transitions.
- The two libraries never animate the same element. GSAP moves wrappers and Motion moves the elements inside them.
- **Reduced motion:** every GSAP branch is gated on `(prefers-reduced-motion: no-preference)`. The Work gallery becomes a normal vertical list with no pinning, and Motion runs with `reducedMotion="user"`.
- **Mobile and tablet (<1024px):** no pinned sections. Work is a vertical editorial list with scroll-scaled imagery.
- **No flash or no-JS:** hero pre-reveal states only apply under a `.js` class set before first paint. A CSS fail-safe reveals everything after 4 s if scripts fail.

## Accessibility

Skip link, semantic landmarks and headings, visible coral focus rings, keyboard-operable menu (Escape closes it and focus returns to the button), labelled icon buttons, `aria-pressed` on the film control, and AA-contrast secondary text.
