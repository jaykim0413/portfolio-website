# Portfolio website

Jay Won Kim's portfolio, built with [Astro](https://astro.build), Tailwind CSS and MDX. Every page is static.

## Commands

Needs Node 26.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start a local server at `localhost:4321` |
| `npm run check` | Type-check the site and its content |
| `npm run build` | Build to `dist/` |

## Where things live

- `src/content/projects/`: one `.mdx` file per project or paper. Fields are defined in `src/content.config.ts`.
- `src/assets/`: project photos, resized automatically at build. Show them with `Photo`. Videos go in `public/media/` and use `Video`.
- `src/data/site.ts`: name, email, links and navigation.
- `src/pages/resume.astro`: résumé content. It has print styles, so printing the page gives a PDF.
- `public/link-preview.png`: the 1200 × 630 image shown when the site is shared. It's a picture of the home page board, so replace it if the projects on the board change.
- `src/styles/global.css`: colours, type and shared styles.

Project pages are built from `Finding` sections: a heading, the text, and an optional chart (`Bars`), photo (`Photo`) or video (`Video`) beside it.

Set `kind: project` to draw an entry as a chip, or `kind: paper` to draw it as a book. The home page board has room for four chips and one book, so a second paper needs a new layout. Anything beyond that still appears in the lists.

`BoardViewer` shows a picture that becomes a 3D model when someone clicks it. The model is a GLB file in `public/models/`, made from the board's STEP file, with its Gerber layers as textures. Each mesh is named after its part (`U1__0`), which is how clicking a part finds its label. The design files themselves aren't in this repo.

## Fonts

Apple devices use their built-in Avenir Next. Avenir needs a paid licence to embed, so everyone else gets Nunito Sans, which is bundled.

## Deploying

The site is live at [www.jaywkim.dev](https://www.jaywkim.dev). Vercel deploys every push to `main` and needs no adapter or environment variables. If the domain changes, update `site` in `astro.config.mjs`.

## Dependencies

`package.json` has an `overrides` entry that gives `svgo`, the SVG optimizer Astro uses, patched versions of `css-select` and `css-what`. Remove it once `svgo` depends on `css-select` 7 and `css-what` 8.1 or newer itself. Don't run `npm audit fix --force`: it can downgrade Astro.
