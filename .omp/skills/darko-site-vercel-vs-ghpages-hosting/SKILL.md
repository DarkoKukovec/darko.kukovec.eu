---
name: darko-site-vercel-vs-ghpages-hosting
description: "darko.kukovec.eu build/deploy failures: the domain is on Vercel while the repo builds for GitHub Pages. Fix the Node version in-repo, tell preview from production, probe the production branch, and verify each host separately."
x-omp-provenance:
  generator: manage_skill
  created: 2026-12-13T15:56:09.443Z
  updated: 2026-12-13T15:56:09.443Z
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

Old Next.js output is identifiable by `__next` / `next-head-count` in the HTML; the Astro rewrite is not. Compare `last-modified` against the deployments list: the live Vercel build is dated **Dec 7 2026** while this repo's `Production` deployments stop at **2021-01-16** — that build came from a manual `vercel --prod` of the old Next.js checkout, so the project's production branch is a ref that no longer exists here.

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

Vercel detects Bun from `bun.lock` (text) or `bun.lockb`, so `bun install` works as the install command. `vercel.json` has **no** production-branch property (`git.deploymentEnabled` only suppresses branches; `alias` applies only when `target=production`), so the branch cannot be fixed from the repo.

## Find the production branch by experiment

Pushing a branch to GitHub DOES create a Vercel deployment within ~2 minutes, so branch names are testable:

```bash
git push github <sha>:refs/heads/<candidate>
sleep 150
gh api "repos/DarkoKukovec/darko.kukovec.eu/deployments?per_page=3" \
  --jq '.[] | {env: .environment, sha: .sha[0:9], ref}'
curl -sS -o /dev/null -w '%{http_code}\n' \
  https://darko-kukovec-eu-git-<candidate>-darko-kukovecs-projects.vercel.app/
git push github --delete <candidate>
```

`env=Production` on the new branch = found it. `master` is NOT it; neither is any of `production legacy nextjs deploy gh-pages www v1 v2 2021 staging dev develop site website homepage old-site release live public docs blog`. Force-pushing an identical sha is a no-op (`Everything up-to-date`) and cannot re-trigger a build.

## No credentials on the Mac

There is no Vercel or DigitalOcean access from this machine: no `~/.vercel`, no `dop_v1_` token anywhere under `~/.config`/`~/.ssh`/`~/Code`, no `doctl` config, no `bw`/`op`/`pass` CLI, nothing in `homelab/fnox.toml`. The omp browser relay cannot work because **Google Chrome is not installed** (Safari + Vivaldi only, and Vivaldi cannot host the relay). So changing the Vercel production branch and editing DNS are user-only steps.

## Verify each host without touching DNS

```bash
# Vercel preview of the newest commit
curl -sS https://darko-kukovec-eu-git-main-darko-kukovecs-projects.vercel.app/ | grep -c Canada
# GitHub Pages artifact, via plain HTTP + resolved Pages IP (HTTPS has no cert until DNS moves)
curl -sS --resolve darko.kukovec.eu:80:185.199.108.153 http://darko.kukovec.eu/ | grep -c Canada
# Pages itself is configured: project URL 301s to the CNAME
curl -sI http://darkokukovec.github.io/darko.kukovec.eu/ | grep -i '^location'
```

Grep a content string added by the change (e.g. `Canada`, `mailto:hi@kuk.is`) and `__next` for the stale site. A `000`/TLS failure on the GitHub IPs before cutover is expected, not a bug.

## Moving to GitHub Pages (recommended)

In the DigitalOcean zone `kukovec.eu`, delete `CNAME darko -> darko-kukovec-eu.vercel.app` and add `A` records for host `darko`: `185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153`. GitHub issues the cert only after the cutover. Then delete the Vercel project so the stale Node 12.x setting stops emailing; `vercel.json` and `engines.node` stay harmless if you ever move back. Poll for the flip with a bounded loop over `dig +short darko.kukovec.eu CNAME` and verify content on each retry.
