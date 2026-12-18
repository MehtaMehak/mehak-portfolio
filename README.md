# Mehak Mehta — Portfolio

Professional portfolio for an aspiring AI Product Manager (targeting AI Product Manager, Product Manager, and Technical Product Manager roles).

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) on [Vite 7](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`
- [Framer Motion](https://motion.dev/) for animation
- [Lucide React](https://lucide.dev/) for icons
- Self-hosted fonts via Fontsource: Inter (body) and Space Grotesk (display)
- [ESLint](https://eslint.org/) (flat config) with typescript-eslint and React Hooks/Refresh plugins

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project structure

```
src/
├── components/
│   ├── layout/      # SkipLink, Navbar, MobileMenu, Footer, Container, Section, SectionHeading
│   ├── sections/    # Hero, Expertise, FeaturedProjects, About, Experience, Education, Skills, Contact
│   └── ui/          # Button, Card, Chip, IconBadge, ProjectCard, MoreProjectRow, SmartLink, Reveal, BrandIcons
├── data/            # Typed content: site, expertise, projects, experience, education, skills
├── hooks/           # useActiveSection (scroll-spy), useScrolled (sticky header state)
├── lib/             # cn helper and shared Framer Motion presets
├── styles/          # Global CSS, Tailwind import, design tokens
├── App.tsx
└── main.tsx
```

## Editing content

All copy and links are data-driven:

- **`src/data/site.ts`** — identity, hero, nav and contact channels.
- **`src/data/expertise.ts`**, **`projects.ts`**, **`experience.ts`**, **`education.ts`**, **`skills.ts`** — the remaining sections. The About paragraphs live in `src/components/sections/About.tsx`.
- **Contact channels** — `site.contact.channels` in `src/data/site.ts` currently has four active entries: **GitHub** (`https://github.com/MehtaMehak`), **LinkedIn** (`https://www.linkedin.com/in/mehak-mehta-productmgt/`), **Email** (`mailto:mehakmehta1232@gmail.com`) and **Résumé** (`/resume.pdf`, served from `public/resume.pdf` and shown as "Download Résumé" in both the Hero and the Contact panel).
- **Hiding a channel** — setting a channel's `href` to `null` hides it wherever it is rendered (the Contact panel, plus the Hero CTA for the résumé). Channels with a non-null `href` appear automatically; no component changes are needed.
- **Metadata** — if the hero headline or description changes, update the `<title>` and meta description in `index.html` to match.
- **Icons** — `lucide-react` no longer ships brand glyphs, so the GitHub and LinkedIn marks are small inline SVGs in `src/components/ui/BrandIcons.tsx`.

## Accessibility & motion

- Semantic landmarks with a skip link to `<main>`, a labeled primary navigation with `aria-current="location"` scroll-spy, and focus styles defined by the design tokens.
- The mobile menu is keyboard operable (toggle with `aria-expanded`/`aria-controls`; closes on Escape, outside click, link click or resizing to desktop, and returns focus to the toggle on Escape).
- Motion is restrained: a short hero load stagger, once-only scroll reveals with a small stagger for card grids, and CSS-only hover states. `prefers-reduced-motion` is respected in JavaScript (no offsets or stagger, content renders immediately) and in CSS.

## Design tokens

All theme tokens live in `src/styles/index.css` under `@theme` and are available as Tailwind utilities:

| Group | Tokens | Example utilities |
| --- | --- | --- |
| Fonts | `--font-sans`, `--font-display` | `font-sans`, `font-display` |
| Surfaces | `--color-background`, `--color-surface`, `--color-surface-raised` | `bg-background`, `bg-surface` |
| Borders | `--color-border`, `--color-border-strong` | `border-border` |
| Content | `--color-foreground`, `--color-muted` | `text-foreground`, `text-muted` |
| Accent | `--color-accent-300` … `--color-accent-600` | `text-accent-400`, `bg-accent-500` |
| Motion | `--ease-out-soft` | `ease-out-soft` |

`@` is aliased to `src/` in both Vite and TypeScript.

## Tooling notes

On Windows machines with Smart App Control enabled, the unsigned native binaries used by Vite 8 (Rolldown), Oxlint and native Rollup are blocked. To keep dev, build and lint working on those machines without changing OS security settings, the project uses portable equivalents:

- **Vite 7 + Rollup WASM** — `overrides.rollup` in `package.json` maps Rollup to `@rollup/wasm-node`. This also works on unrestricted machines; builds are just slightly slower than with native Rollup.
- **ESLint** — used instead of Oxlint because Oxlint's native binary can be blocked.
- **TypeScript 5.9** — chosen for compatibility with typescript-eslint.

If the native binaries are available on your machine, the Rollup override can be removed and the tooling updated to the latest versions.
