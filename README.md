# TITUMIR's Portfolio

Academic portfolio website built as a static, GitHub Pages-compatible foundation.

## Phase 0 Status

This repository establishes the complete, **content-empty** architectural foundation:

- Exact nine-section navigation and document structure
- Desktop masthead header with inline search and light/dark theme switch
- Smartphone and tablet header with morphing hamburger menu, centered title, compact search panel, and theme switch
- Real-content search engine indexed to `src/data/portfolioContent.ts` (zero invented entries)
- Persistent Light Mode and Dark Mode with pre-paint theme initialization
- Editorial typography (`Cormorant Garamond`, `Public Sans`, `IBM Plex Mono`) and WCAG 2.2 AA contrast targets
- Full `prefers-reduced-motion` compliance and keyboard accessibility

No personal biography, academic results, projects, awards, leadership roles, publications, photographs, or contact details have been added yet. Content will be populated incrementally section by section after verification and explicit approval.

## Section Architecture

1. Hero / Header (`#hero`)
2. About Me (`#about-me`)
3. Academic Profile & Intellectual Development (`#academic-profile`)
4. Projects, Research & Portfolio Showcase (`#projects-research`)
5. Leadership, Activities & Community Impact (`#leadership-activities`)
6. Honors, Awards & Recognition (`#honors-awards`)
7. Writing, Publications & Intellectual Engagement (`#writing-publications`)
8. Resume, Credentials & Supporting Evidence (`#resume-credentials`)
9. Contact & Professional Footer (`#contact-footer`)

## Local Development

```bash
npm install
npm run dev
```

## Verification Commands

```bash
# Run unit tests for search and theme logic
npx tsx --test src/utils/search.test.ts src/utils/theme.test.ts

# Type-check and lint
npm run lint

# Build static production bundle (outputs to ./dist)
npm run build
```

## Deploying to GitHub Pages

1. Vite is configured with `base: './'`, so built assets resolve cleanly on both custom domains and repository subpaths (`https://<username>.github.io/<repo>/`).
2. Navigation uses standard fragment hashes (`#about-me`, `#projects-research`, etc.), so refreshing or sharing direct section links does not trigger static-host 404 errors.
3. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source.
4. Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs tests, builds `./dist`, and deploys automatically.
5. Once a verified production URL is live, add `<link rel="canonical" ...>` in `index.html`, `Sitemap: <url>/sitemap.xml` in `public/robots.txt`, and a matching `public/sitemap.xml`.

## Adding Content (Phases 1–9)

Verified section entries belong in `src/data/portfolioContent.ts` under each section's `entries` array. The search index automatically picks up new entries, titles, summaries, organizations, dates, categories, and keywords without requiring changes to the search component.

Never commit private identification numbers, home addresses, personal phone numbers, confidential letters, or unredacted documents to a public repository.
