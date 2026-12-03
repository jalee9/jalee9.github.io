# jennifer lee · personal site

The source for **https://jalee9.github.io**: research, teaching, Field Notes, speaking, and about.
Built with [Astro](https://astro.build) and published by GitHub Pages. Brand rules live in the
*Jennifer Lee — Brand Style Guide* (deep blue + warm gold, Fraunces + DM Sans).

## Updating the site (no code needed)

**Easiest: the browser editor.** Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub, and pick this repository.
You'll see **Field Notes, Speaking, Research and Courses**. Add or edit an entry, press **Save**, and the site rebuilds by itself in about two minutes.

**Or edit in GitHub.** Every page's content is a plain text file:

| To add… | Add a file to | Copy this one as a template |
|---|---|---|
| A Field Notes post | `src/content/field-notes/` named `YYYY-MM-DD-short-title.md` | `2026-04-15-the-door-that-changed-everything.md` |
| A talk | `src/content/talks/` | `copilot.md` |
| A research piece | `src/content/research/` | `discussion-boards.md` |
| A course case study | `src/content/courses/` + images in `public/images/<course>/` | `cts-115.md` |

Things that update **automatically**:
- **Credly badges** are refreshed from your public Credly profile before every build, and every Monday.
- **Talks with a future date** appear under "Coming up" and move into the list once the date passes.
- Lists, year groups, filters, the home page, and the RSS feed rebuild themselves.

Rules we agreed on: posts keep their original dates; full papers and slide decks are shared **by request** (Open Hours), not posted; no student data or LMS screenshots.

## For web developers

```bash
npm install
npm run dev        # local preview at http://localhost:4321
npm run build      # static site in dist/
```

- `src/content.config.ts`: the content types and their fields
- `src/pages/`: one file per page (`[id].astro` files make the detail pages)
- `src/styles/global.css`: design tokens and all styles
- `src/data/`: site info, About page, tools, Credly snapshot
- `scripts/fetch-credly.mjs`: refreshes `src/data/credly.json`
- `.github/workflows/deploy.yml`: build and deploy; `.pages.yml`: browser editor setup

Old `/blog/*.html` links redirect to their new Field Notes pages.

Site design and code built with help from Claude. Content by Jennifer Lee.
