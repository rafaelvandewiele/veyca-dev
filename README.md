# veyca.dev

Source for the veyca.dev website — a Next.js site, statically exported, ready to deploy on Cloudflare Pages.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** for styling, with a token system in `src/app/globals.css`
- **Framer Motion** for scroll reveals and the hero panel
- **@fontsource** self-hosted fonts (Space Grotesk, Inter, JetBrains Mono) — no runtime dependency on Google Fonts
- Fully static export (`output: "export"` in `next.config.ts`) — no server/Node runtime needed to host it

## Editing content

Almost everything on the site — brand info, hero copy, services, tech stack,
projects, timeline, social links, contact details, SEO — is controlled from
one file:

```
src/config/site.ts
```

Open it and read the numbered comment blocks. To add a project, for example,
push a new object into the `projects` array — a page is automatically
generated for it at `/projects/<slug>` with no other changes needed.

Images referenced from the config live under `public/images/`:

```
public/images/profile/    → your profile photo (about.image in config)
public/images/projects/   → project screenshots (project.image in config)
public/images/logo/       → the veyca.dev logo mark
public/images/og/         → social share image
```

Placeholder images have been generated for anything not yet supplied —
replace them with real photos/screenshots before launch (each placeholder
says where it belongs and what to swap it for).

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Building

```bash
npm run build
```

This produces a static site in the `out/` folder — plain HTML, CSS and JS,
no server required.

## Deploying to Cloudflare Pages

1. Push this project to a GitHub/GitLab repo (or use Cloudflare's direct upload).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Framework preset: **Next.js (Static HTML Export)**, or set manually:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Deploy. Cloudflare Pages serves the static export directly and handles
   clean URLs automatically (`/about` → `about.html`) — no extra config
   needed.
5. Add `veyca.dev` as a custom domain under the Pages project's **Custom domains** tab.

### Contact form

The contact form posts to the Cloudflare Pages Function at
`functions/api/contact.ts`. Configure `RESEND_API_KEY`, `CONTACT_FROM`
and `CONTACT_TO` in the Cloudflare Pages project to deliver submissions.
If email delivery is not configured, the form explains that and visitors
can use the direct `mailto:` link. Contact submissions are not forwarded
to another project as a fallback.

## Project structure

```
src/
  app/                  Routes (App Router) — one folder per page
    about/               /about
    projects/            /projects, /projects/[slug]
    timeline/             /timeline
    contact/              /contact
    privacy/, terms/      legal placeholders
    layout.tsx            root layout, fonts, SEO defaults, JSON-LD
    sitemap.ts, robots.ts generated at build time
  components/
    layout/               Navbar, Footer
    sections/              Hero, About, Services, TechStack, Timeline, Contact, Socials…
    projects/              ProjectCard
    ui/                    Container, Button, SectionLabel, Reveal — shared primitives
  config/
    site.ts               ← the file you actually edit
  lib/
    icons.tsx              maps config icon-name strings to lucide-react icons
    utils.ts               small class-name helper
public/
  images/                 logo, profile, project images, OG image
  favicon.ico, apple-touch-icon.png, robots.txt (generated)
```

## Notes

- All colours flow from the CSS custom properties at the top of
  `src/app/globals.css` (`--veyca-*`) — change the palette there, not in
  individual components.
- Reduced-motion is handled globally via `<MotionConfig reducedMotion="user">`
  in `src/app/layout.tsx`, so every animation in the app automatically
  respects a visitor's OS-level "reduce motion" setting.
- `npm run lint` and `npm run build` both run clean with zero errors/warnings.
