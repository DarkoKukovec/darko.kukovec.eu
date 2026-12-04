// Personal projects. Each entry is real and lives in the homelab or on the forges.
// `status` is the honest current state, not a marketing label.

export interface Project {
  name: string;
  tagline: string;
  status: string;
  stack?: string;
  url?: string;
}

export const projects: Project[] = [
  {
    name: 'remembrall',
    tagline:
      'Long-term memory for coding agents. A vector-backed recall/retain engine the agents talk to, with per-person isolation compiled into the image.',
    status: 'Live',
    stack: 'Python · Postgres + pgvector · MCP',
  },
  {
    name: 'ideator',
    tagline:
      'A local web IDE for driving AI coding agents. Pick a project, create a worktree, run agents in it, then review what they wrote as a diff or rendered prose, commenting inline like a pull request.',
    status: 'Active',
    stack: 'TypeScript · Git worktrees',
  },
  {
    name: 'big-picture',
    tagline:
      'A personal news aggregator. Ingests RSS/Atom feeds into Postgres, keeps a revision history of every change, and serves the archive back as a read-only page.',
    status: 'Live',
    stack: 'Bun · Hono · Postgres',
  },
  {
    name: 'chronoscope',
    tagline:
      'All of history on one map and one timeline. Scrub or play time and borders morph, events ripple in, voyages animate. Click anything for context: what else was happening, whose territory it was, and a live summary.',
    status: 'Active',
    stack: 'TypeScript · WebGL',
  },
  {
    name: 'wanderlust',
    tagline:
      'A travel-planning playground: Markdown in git, plus an agent that does research, drafts, and revision history — the plan is a document you can fork.',
    status: 'Active',
    stack: 'Markdown · agents',
  },
  {
    name: 'tvinder',
    tagline: 'Tinder for picking what to watch tonight. One person swipes, the other decides.',
    status: 'Live',
    stack: 'TypeScript',
  },
  {
    name: 'bookie',
    tagline:
      'Self-hosted ebook library: shared catalog, personal collections, read tracking, ratings, in-browser preview, and email delivery.',
    status: 'Live',
    stack: 'TypeScript · Postgres',
  },
  {
    name: 'food',
    tagline:
      'A recipe site where the recipes are the source code. Each recipe is one TypeScript module validated against a schema; no database, no editor. Adding a recipe is a commit.',
    status: 'Live',
    stack: 'TypeScript · zod',
  },
  {
    name: 'papp',
    tagline:
      'Grocery price comparison across Croatian store chains. Reads live data from a self-hosted price API; the database holds only users and preferences.',
    status: 'Live',
    stack: 'Next.js · NestJS · Postgres',
  },
  {
    name: 'madrac',
    tagline:
      'Personal finance aggregation: pull balances and transactions from banks, cards, and brokers into one view with a single reconciliation model.',
    status: 'Design',
    stack: 'TypeScript',
  },
  {
    name: 'timelapse',
    tagline:
      'Captures frames from RTSP camera feeds and generates timelapses. A collector service and a web UI/API in one stack.',
    status: 'Live',
    stack: 'Docker · RTSP',
  },
];
