---
name: darko-kukovec-eu-content-edit
description: "Edit content lists (links, airports, countries, hardware, shows) on the darko.kukovec.eu Astro site and verify + ship the change the way this repo does it."
---

# darko.kukovec.eu content edit

Repo: `~/Code/Personal/darko.kukovec.eu` (Astro 7, static, GitHub Pages on a custom domain).

## Where content lives
`src/data/homepage.ts` is the single source for the homepage: `profile`, `links`, `talks`,
`openSource`, `countries`, `airports`, `ships`, `activeShows`, `endedShows`, `hardware`,
`devSoftware`, `otherSoftware`. Pages in `src/pages/*.astro` only render these arrays, so a
content change is normally a one-line data edit — no template edit.

Conventions in that file:
- `airports` / `countries` are alphabetical by country name (not by flag or city), entries as
  `{ flag: '🇧🇪', name: 'City, Country' }`. Full airport names spelled out to match existing
  entries ("John F. Kennedy International Airport, New York, NY"). Within a country group the
  order is NOT alphabetical, so a new city can go anywhere in its group.
- `countries` entries carry `business` / `pleasure` strings in `YYYY - City` form; those strings
  render as `data-title` tooltips on the 💼/🍹 icons, so keep the user's exact wording.
- `links` entries: `{ icon, label, href?, text }`. `index.astro` renders an `<a>` whenever `href`
  is set, so making a plain-text entry clickable = add `href` (e.g. `mailto:hi@kuk.is`).
- Counts on the page come from `array.length`, so adding an entry also updates the heading.
  `hardware`, `links` and `devSoftware` have NO count heading.

## Gotchas
- The job title appears TWICE in `profile`: `role` ("Principal Engineer @ Infinum") and inside the
  `intro` sentence ("I'm a Principal Engineer at Infinum, ..."). A title change is two edits.
- Country/city data (trip years, cities) is not derivable from the repo — ask with an `ask` form
  instead of guessing years.

## Verify (cheap, seconds)
```
bun run check          # expect: 0 errors, 0 warnings (16 pre-existing hints)
bun run build          # then grep dist/index.html
grep -oE 'Airports \([0-9]+\)' dist/index.html
grep -c 'Barcelona, Spain' dist/index.html
```
The rendered count plus a per-entry `grep -c` of 1 catches both a missed entry and an accidental
duplicate. Also `grep -c` the OLD string and expect 0. Note: entries render as
`<li><span class="i">flag</span>name</li>`, so a `grep` pattern that spans the flag span will not
match — grep the bare name only.

## Ship
Commit with the eval `commit` namespace (`d = await commit.draft(); await d.commit(subject)`), not
`git add`/`git commit`. `.atrm/project.json` shows as an unrecorded change from another program —
leave it alone.

Push to BOTH remotes; the site builds from GitHub Pages, Forgejo is the primary repo:
```
git push github main && git push origin main
```
`github` = github.com:DarkoKukovec/darko.kukovec.eu.git, `origin` = ssh://git@repos.kuk.is:4364.
