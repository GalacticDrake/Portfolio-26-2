# Portfolio 2026

A UX/Product Design portfolio built with **Astro**, **React**, **MDX**, and **TypeScript**, featuring an editorial homepage, a live design-system styleguide, and themed interactive case studies.

## Tech Stack

- **Framework:** [Astro 5](https://astro.build/)
- **Interactive Islands:** [React 19](https://react.dev/) (`@astrojs/react`)
- **Content:** [MDX](https://mdxjs.com/) (`@astrojs/mdx`) via Astro Content Collections
- **Language:** TypeScript 5.7
- **Styling:** Tokenized CSS custom properties (`tokens.css` & `global.css`)

## Pages & Routes

| Route | Source | Description |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Editorial homepage with rotating hero headlines, strength cards, and case study listings |
| `/styleguide` | `src/pages/styleguide.astro` | Design system reference for typography, color tokens, and UI components |
| `/case-studies/cuddles` | `src/content/case-studies/cuddles.mdx` | Case study (`dc-001`) |
| `/case-studies/home-assistant-green` | `src/content/case-studies/home-assistant-green.mdx` | Case study (`cs-002`) |
| `/case-studies/osiris` | `src/content/case-studies/osiris.mdx` | Case study (`cs-001`) |

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── icons/                 # Local SVG icons for homepage and case studies
├── src/
│   ├── components/
│   │   ├── case-study/        # Case study sections, cards, grids, and React islands
│   │   ├── common/            # Shared UI primitives (buttons, pills, headers, links)
│   │   ├── home/              # Homepage hero, strengths, and case study cards
│   │   └── layout/            # Page container, contact bar, and footer
│   ├── content/
│   │   └── case-studies/      # MDX case study content files
│   ├── data/
│   │   └── home.ts            # Homepage copy, strengths, case study metadata, contact links
│   ├── layouts/               # BaseLayout and CaseStudyLayout
│   ├── pages/                 # File-based Astro routes
│   ├── styles/                # Design tokens (tokens.css) and global styles (global.css)
│   └── content.config.ts      # Content collection schema definitions
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start the local dev server
npm run dev

# Build the production site to ./dist
npm run build

# Preview the production build locally
npm run preview
```

## Customization

- **Homepage Copy & Contact Links:** Update `src/data/home.ts` (including `contactLinks` for Email and LinkedIn).
- **Design Tokens:** Adjust colors, typography, spacing, and theme variables in `src/styles/tokens.css`.
- **Case Studies:** Edit or add MDX files in `src/content/case-studies/` following the schema in `src/content.config.ts`.
