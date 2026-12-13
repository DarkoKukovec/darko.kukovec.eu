---
name: darko-site-vercel-vs-ghpages-hosting
description: "darko.kukovec.eu build/deploy failures: the domain is on Vercel while the repo builds for GitHub Pages. Fix the Node version in-repo, tell preview from production, and verify each host separately."
x-omp-provenance:
  generator: learn
  created: 2026-12-13T15:20:52.168Z
  updated: 2026-12-13T15:20:52.168Z
  sessions:
    - 01a26f1a-ed1d-71ba-bc94-59d845bb87ea
  projects:
    - /Users/darko/Code/Personal/darko.kukovec.eu
---

# darko.kukovec.eu hosting: Vercel vs GitHub Pages

Repo `~/Code/Personal/darko.kukovec.eu` builds for GitHub Pages (`Deploy to GitHub Pages` workflow, `public/CNAME`), but the live domain is served by **Vercel**: DigitalOcean-hosted DNS has `CNAME darko.kukovec.eu -> darko-kukovec-eu.vercel.app`. A green Actions run therefore does NOT mean the site updated.

## Triage a build/deploy report

```bash
# Which host made each deployment for a sha: env=github-pages vs env=Preview
gh api "repos/DarkoKukovec/darko.kukovec.eu/deployments?per_page=3" \
  --jq '.[] | {env: .environment, sha: .sha[0:9], ref}'

# Who actually answers for the domain
dig +short darko.kukovec.eu CNAME          # -> darko-kukovec-eu.vercel.app
curl -sSI https://darko.kukovec.eu/ | grep -i '^server'   # Vercel | GitHub.com
```

Old Next.js output is identifiable by `__next` / `next-head-count` in the HTML; the Astro rewrite is not.

## 'Found invalid or discontinued Node.js Version: "12.x"'

The stale version lives in Vercel **Project Settings**, not the repo. Fix it in-repo — `engines.node` overrides Project Settings:

```json
// package.json
{ "engines": { "node": "26.x" } }
```

Available majors on Vercel: 22.x / 24.x / 26.x (26.x default). Also commit `vercel.json` so the build is not left to autodetect:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "astro",
  "installCommand": "bun install",
  "buildCommand": "bun run build",
  "outputDirectory": "dist"
}
```

Vercel detects Bun from `bun.lock` (text) or `bun.lockb`, so `bun install` works as the install command.

## Preview vs production

Vercel has `main` configured as a **preview** branch, so a passing Vercel build publishes only to
`https://darko-kukovec-eu-git-main-darko-kukovecs-projects.vercel.app/` and production keeps the old site.
Production branch is dashboard-only. No Vercel token, `~/.vercel`, fnox entry, or `doctl` config exists on the Mac, and the omp browser relay may be unavailable — so this step (and any DNS change) belongs to the user.

## Verify each host without touching DNS

```bash
# Vercel preview of the newest commit
curl -sS https://darko-kukovec-eu-git-main-darko-kukovecs-projects.vercel.app/ | grep -c Canada
# GitHub Pages artifact, via plain HTTP + resolved Pages IP (HTTPS has no cert until DNS moves)
curl -sS --resolve darko.kukovec.eu:80:185.199.108.153 http://darko.kukovec.eu/ | grep -c Canada
```

Grep a content string added by the change (e.g. `Canada`, `mailto:hi@kuk.is`) and `__next` for the stale site. A `000`/TLS failure on the GitHub IPs before cutover is expected, not a bug.

## Moving to GitHub Pages (if chosen)

Replace the Vercel CNAME in DigitalOcean with `A`/`ALIAS` records `185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153` (or a CNAME to `DarkoKukovec.github.io`). GitHub issues the cert only after the cutover. Then the repo needs no further change.
