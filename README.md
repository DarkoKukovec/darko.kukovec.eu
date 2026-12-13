# darko.kukovec.eu

Personal website. A static Astro site that replaces the old Next.js one, deployed to GitHub
Pages under the custom domain `darko.kukovec.eu`. The public index follows the previous design —
dark theme, Fira Mono, the same section order — with the data refreshed for 2026.

**Status:** deployed to GitHub Pages. The DNS record for `darko.kukovec.eu` still points at the old
Vercel project, so the Pages build is reachable at `http://darkokukovec.github.io/darko.kukovec.eu/`
and not yet at the custom domain.

```mermaid
graph LR
  src[src/pages + content] --> astro[astro build]
  astro --> dist[dist/]
  dist --> gh[GitHub Pages]
  gh --> dns[darko.kukovec.eu]
```

| Layer   | Choice                          |
| ------- | ------------------------------- |
| Static  | Astro (output: static)          |
| Content | Markdown content collections    |
| Deploy  | GitHub Pages via Actions        |
| Domain  | `darko.kukovec.eu` (CNAME)      |

## Pages

- `/` — public index: about, blog, talks, open source, hobbies, what I use.
- `/crumbs` — blog posts (public).
- `/lab`, `/hass`, `/projects`, `/travel` — unlisted: `noindex`, disallowed in `robots.txt`,
  excluded from the sitemap, and linked only from the unlisted nav.

## Develop

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # static output in dist/
bun run check    # astro check (types)
```

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds with Bun and publishes `dist/` to GitHub
Pages. The `public/CNAME` file carries the custom domain; point the DNS record for
`darko.kukovec.eu` at GitHub Pages once the site is live.
