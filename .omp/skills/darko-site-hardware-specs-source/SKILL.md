---
name: darko-site-hardware-specs-source
description: "Fill in homelab hardware specs for darko.kukovec.eu content edits from the homelab repo docs instead of guessing, and ship the change to both git remotes."
x-omp-provenance:
  generator: learn
  created: 2026-12-13T12:41:23.591Z
  updated: 2026-12-13T12:41:23.591Z
  sessions:
    - 01a26f1a-ed1d-71ba-bc94-59d845bb87ea
  projects:
    - /Users/darko/Code/Personal/darko.kukovec.eu
---

# darko.kukovec.eu hardware specs source

Use when editing `src/data/homepage.ts` on `~/Code/Personal/darko.kukovec.eu` and a hardware or
self-hosted-software entry needs real specs.

## Where specs live

Read them, never recall them:

- `~/Code/Personal/homelab/docs/hardware/Hardware.md` — per-host table: exact model, CPU, RAM, disks, OS, IP
- `~/Code/Personal/homelab/docs/hardware/Infrastructure.md` — short role + spec summary per host, plus the host-name glossary

Verified values (as of 2026-12):

| Host | Entry text source |
| --- | --- |
| Trpimir | Intel NUC8i7HVK **"Hades Canyon"** (NOT Skull Canyon), i7-8809G, 32 GB DDR4, 2 TB NVMe, Plex transcoding |
| Aoostar WTR PRO | Ryzen 7 5825U, 64 GB DDR4-3200, Proxmox host; TrueNAS guest holds 4x 12 TB RAID-Z1 |
| UniFi stack | UniFi Gateway Max, USW Lite 16 PoE, U6+ AP, Cloud Key Gen2 Plus |
| Home Assistant Yellow | Raspberry Pi CM4, 8 GB RAM, 256 GB storage, Zigbee coordinator |

If the user names a model that contradicts `dmidecode`-backed docs (e.g. "Skull Canyon"), use the docs
and say so in the reply.

## Product-page links

`home-assistant.io/yellow` and `nabucasa.com/hardware/yellow` both 404. Use
`https://www.nabucasa.com/hardware/`. HEAD-check every URL before writing it:

```bash
curl -sS -o /dev/null -L --max-time 12 -w '%{http_code} %{url_effective}\n' "$u"
```

## Data shape

`hardware: HardwareItem[]` where `HardwareItem = { name, url?, note? }`; the template renders
`{url ? <a> : name} — note`. Software lists are `{ name, url }[]` split into `devSoftware`
("Development & everyday") and `homelabSoftware` ("Homelab").

## Verify and ship

```bash
bun run check          # expect 0 errors
bun run build          # expect exit 0
grep -cF "<full rendered line>" dist/index.html   # per new entry
grep -cE "<dropped names>" dist/index.html        # expect 0 matches
```

Then push to **both** remotes — GitHub Pages deploys from `github`, the forge copy is `origin`:

```bash
git push github main && git push origin main
```
