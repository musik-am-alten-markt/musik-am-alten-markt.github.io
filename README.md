# Musik am Alten Markt

Website of the Musik am Alten Markt music shop in Landstuhl.
Built with TanStack Start (React 19); every route is rendered to static HTML
at build time and served by GitHub Pages.

## Hosting

- URL: <https://musik-am-alten-markt.github.io/>
- Host: GitHub Pages, published from the `main` branch by GitHub Actions
- No server, no database, no login

The site URL used for canonical links, Open Graph tags, JSON-LD and the sitemap
is defined in `src/lib/site.ts` and, for the sitemap reference, in
`public/robots.txt`.

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`:

1. install dependencies with Bun, respecting the lockfile
2. build the site
3. verify that all three routes were prerendered
4. upload `dist/client` as the Pages artifact
5. deploy it

The published directory is `dist/client`: one HTML file per route, the hashed
assets and `sitemap.xml`. `dist/server` is not published.

One-time setup in the repository: **Settings → Pages → Source: GitHub Actions**.
On GitHub Free the repository has to be public, otherwise Pages refuses to
publish.

## Local development

Requirement: Bun 1.4.5

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # writes dist/client
bun run preview
```
