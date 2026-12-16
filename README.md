# Muhammad Said — Portfolio

Personal portfolio built with Next.js 16.5, React 19, TypeScript, and Motion. The selected editorial design lives at `/`. Previous `/v1`, `/v2`, and `/v3` links permanently redirect to the home page; the alternative designs and version selector have been removed.

## Development

Use Node.js 24 LTS (also set in `.nvmrc` and `package.json`).

```bash
nvm use
npm ci
npm run dev
```

Production checks and local preview:

```bash
npm run check
npm start
```

`check` runs ESLint, generates Next.js route types, checks TypeScript, and builds the production app. The default port is 3000; `npm start -- --port 3001` uses a different port. No database, API keys, or backend setup is needed.

## Deploy to Vercel

1. Push this project to a GitHub repository, then import that repository into Vercel.
2. Select the directory containing this `package.json` as the **Root Directory**. If the repository contains this app directly, leave the root as `.`.
3. Use **Next.js** as the framework, **Node.js 24.x**, `npm ci` for installation, and `npm run build` for the build command. Leave the output directory at the framework default.
4. Deploy. Vercel supplies the production hostname through `VERCEL_PROJECT_PRODUCTION_URL`, which the app uses for canonical URLs, sitemap entries, and social metadata.
5. For a preferred custom domain, add it in Vercel's domain settings. Optionally set `SITE_URL=https://your-domain.com` in the project's environment variables, then redeploy. The value must be an absolute HTTP or HTTPS URL; the app uses its origin.

The optional setting is documented in `.env.example`. Local builds fall back to `http://localhost:3000`. Vercel preview deployments use `noindex` metadata, block crawling in `robots.txt`, and publish an empty sitemap. Production deployments allow indexing. Vercel's **Automatically expose System Environment Variables** setting should remain enabled (the default).

The app includes a generated PNG social preview at `/opengraph-image`, `robots.txt`, a bilingual sitemap containing the home and project story pages, branded icons, and a custom 404 page. Image optimization uses Next.js's default loader, supported by Vercel; do not switch to a static export without configuring image handling.

See [Vercel's system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) and [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Content and behavior

- `app/components/portfolio.tsx`: page sections, project cards, and contact links.
- `app/lib/projects.json`: ten projects, images, technology stacks, and live/source links. The original six came from the owner's Hyro portfolio; Imessage, Naqla, ClinicBook, and Sanad use their GitHub repository details.
- `app/lib/certificates.json`: twelve credentials, source documents, and IBM and Claude Academy verification links.
- `app/lib/stack.json`: grouped tools and their roles.
- `app/lib/content.ts`: content exports and FAQs.
- `app/lib/site.ts`: title, description, deployment origin, and indexing policy.
- `app/components/skills-panel.tsx`: compact, keyboard accessible skills tabs.
- `app/components/certificate-rail.tsx`: finite horizontal certificate rail driven by normal vertical scrolling, with native horizontal scrolling for reduced motion and short viewports.
- `app/components/interactions.tsx`: mobile navigation, certificate filters and centered previews, and local interactive demos.
- `app/components/editorial-motion.tsx`: entrance choreography, artwork interaction, and a pause control.
- `app/components/ui/`: motion components adapted from Motion Primitives through 21st.dev. Attribution is preserved in `THIRD_PARTY_NOTICES.md`.
- `public/certificates/`, `public/projects/`, and `public/brand/fold.svg`: portfolio assets and the selected identity.

Certificate previews support Escape, focus restoration, and original document links. Motion follows system preferences and can be paused on the page. Contact actions open the visitor's email app or the supplied social profiles. Interactive demos run locally in the browser.

The interface uses the requested nickname, Muhammad Said. Original certificates retain their issued names. Project data and screenshots came from the owner's Hyro project; Sanad and the contact email came from the supplied GitHub profile and repository READMEs.

Imessage and ClinicBook have public browser demos linked through `demoUrl`, while their complete backend implementations remain available in the source repositories. `liveUrl` remains reserved for full application deployments; the card uses **Try browser demo** and a sample data note when `demoUrl` exists. Source links stay available. The Imessage image is a local demo screenshot; ClinicBook's SVG is project overview artwork. See `demo-deployments/README.md` for the sandbox boundaries, pinned source commits, and reproducible patches. To link a full deployment later, set `liveUrl`, remove `demoUrl`, and set `status` to `active-development`.

Naqla links to its [live beta](https://naqla-beta.vercel.app/) and [repository](https://github.com/muhammadsaid16/naqla). Its WebP artwork comes from the deployed app’s official social image, rather than an application screenshot. It is placed third for its browser engine integration, move analysis, and adaptive training in a working deployed product.

The project array controls display order. The current editorial order is Imessage, Quran Cognitive OS, Naqla, ClinicBook, Ruvren, Kinetix Studio, Qestak, Sanad, atelier.os, and Ledger. It prioritizes documented technical depth, feature breadth, and demonstrated product completeness rather than assigning objective quality scores. The `index` values follow that order.

## Project stories and languages

English remains at `/`; Arabic is at `/ar`, with server rendered `lang` and `dir` attributes, translated UI, and locale specific metadata. The language switch keeps the project slug when reading a story. Original certificate titles and technology names retain their official spelling. The certificate rail keeps its horizontal geometry in LTR in both languages while localizing its controls and card text.

All ten projects have a shareable `/projects/<id>` page and an Arabic counterpart under `/ar/projects/`. The top three include detailed narratives from `app/lib/case-studies.ts` and system diagrams from `app/lib/architecture.ts`; other pages provide a factual overview, screenshot/artwork, technology stack, and live/demo/source links. All twenty project pages and the two home pages are included in the sitemap with language alternates. The two document layouts share `app/components/document-layout.tsx`; `global-not-found.tsx` handles unmatched routes across both root layouts.

The work enquiry section provides a direct email action for frontend and full stack opportunities.

`public/demos/` contains H.264 MP4 walkthroughs and English/Arabic WebVTT captions. Imessage uses the application's explicitly labeled local demo with sample data; it demonstrates the interface, not server delivery. ClinicBook was run locally with its real SQLite API, seeded accounts, and mock payment provider; the video shows directory/profile, slot selection, booking, simulated checkout, and the patient dashboard. No real payments or public deployment are implied. Videos use native controls and `preload="none"`, with posters and text transcripts. ClinicBook's walkthrough expands from its card and is also on its project page; Imessage's lives on its project page.

## Filters, services, and sharing

`app/components/project-catalog.tsx` filters the existing server rendered cards by type and technology. `app/lib/project-categories.ts` defines the memberships. Combining filters uses intersection; counts are announced, empty combinations offer a reset, and the original project priority is preserved. No JavaScript is required to read the initial list of all projects.

The services section links interface, full stack, and local data work to project evidence and the contact section. The architecture diagrams include text descriptions and adapt to a simple list on narrow screens.

`public/social/projects/` contains a distinct 1200 × 630 PNG for each project. Every project page uses its own image in Open Graph and Twitter metadata, and project cards link to the image file. Regenerate them after project text or screenshots change with `node scripts/generate-project-images.mjs` (uses the installed Sharp dependency). These are composed from the owner's existing screenshots/artwork and verified descriptions.

Public browser sandboxes: [Imessage](https://imessage-muhammadsaid-demo.vercel.app/) and [ClinicBook](https://clinicbook-muhammadsaid-demo.vercel.app/). Their state stays in each visitor's browser, there are no real payments or authenticated server sessions, and source repositories retain the full implementation. `node scripts/prepare-public-demos.mjs` reproduces the deployed variants from pinned source and reviewed patches; it does not deploy automatically. See `demo-deployments/README.md` for verification and redeployment instructions.
