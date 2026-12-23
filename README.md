# Portfolio website

Jay Won Kim's portfolio, built with [Astro](https://astro.build), Tailwind CSS and MDX. Every page is static.

## Commands

Needs Node 22.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start a local server at `localhost:4321` |
| `npm run check` | Type-check the site and its content |
| `npm run build` | Build to `dist/` |

## Where things live

- `src/content/projects/`: one `.mdx` file per project. Fields are defined in `src/content.config.ts`.
- `src/data/site.ts`: name, email, links and navigation.
- `src/pages/resume.astro`: résumé content. It has print styles, so printing the page gives a PDF.
- `src/styles/global.css`: colours, type and shared styles.

Project pages are built from `Finding` sections: a heading that states the result, the text, and an optional chart (`Bars`) or key figure (`KeyFigure`) beside it.

The home page board has room for four projects. A fifth will still appear in the project list.

## Fonts

Apple devices use their built-in Avenir Next. Avenir needs a paid licence to embed, so everyone else gets Nunito Sans, which is bundled.

## Deploying

Import the repository in Vercel and keep the detected Astro settings. No adapter or environment variables are needed.
