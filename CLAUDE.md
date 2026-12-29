# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Personal portfolio site for Rowell Mark Blanca (rowellblanca.dev), built with Next.js 16 (App Router, Turbopack) and React 19, TypeScript, Tailwind CSS, and SCSS modules. It now also includes a self-hosted admin CRM (leads, projects, testimonials, messages) backed by Prisma/NeonDB (PostgreSQL). No test suite exists in this repo.

## Commands

```bash
npm run dev          # start dev server at http://localhost:3000
npm run build        # production build
npm run start         # run production build
npm run lint          # eslint . (flat config in eslint.config.mjs; `next lint` was removed in Next 16)
npm run seed          # seed NeonDB with portfolio projects + sample CRM leads (scripts/seed.js)
npm run seed:reset    # same, but purges existing Project rows first
npx prisma generate    # regenerate the Prisma client into lib/generated/client after schema.prisma changes
npx prisma db push     # push schema.prisma changes to NeonDB (no migrations folder is checked in)
```

There is no test runner configured — do not assume Jest/Vitest exist.

## Environment variables

See `.env.example` for the full list. Required locally:
- `DATABASE_URL` — NeonDB (Postgres) connection string, used by Prisma (`lib/prisma.ts`).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — **local development only** (`.env.local`): lets you sign in to the admin without a database. Ignored by production builds (live and Vercel previews), where login is a `User` row only. Create/reset that row with `npm run admin:password -- you@example.com` (scripts/set-admin-password.js, run against the live `DATABASE_URL`).
- `MAILTRAP_HOST` / `MAILTRAP_PORT` / `MAILTRAP_USER` / `MAILTRAP_PASS` (+ optional `MAILTRAP_TO`, `MAILTRAP_FROM`) — SMTP creds for `lib/mailer.ts`, used by the contact API route to email new inquiries.
- `MAIL_FROM_EMAIL` (default `hello@rowellblanca.dev`) / `MAIL_NOREPLY_EMAIL` (default `noreply@rowellblanca.dev`) — sender addresses in `lib/mailer.ts`. Mail that expects a reply (admin replies, invoices) uses `MAIL_FROM_EMAIL`; automated mail (receipts, internal notifications) passes `noReply: true` and uses `MAIL_NOREPLY_EMAIL`. Public-facing contact email across the site is `hello@rowellblanca.dev`.
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — fallback form submission used by `components/ui/contactForm.tsx`.

Firebase has been removed entirely (package and `utils/firebaseconfig.tsx`) — the project detail page and all project listings go through `/api/projects` (Prisma/NeonDB). (`app/api/admin/seed-firebase/route.ts` is a misnomer: it seeds NeonDB via Prisma, not Firebase.)

## Architecture

### Public site vs. admin CRM
- **Public site** (`app/(marketing pages)`, `components/homepage/`, `components/footer/`): the original portfolio — About, Contact, My Work, dynamic project detail page.
- **Admin CRM** (`app/admin/**`, `app/api/admin/**`, `app/api/crm/**`): a self-hosted back office for managing leads, projects, testimonials, and contact messages, backed by NeonDB via Prisma. `components/layout/layout-shell.tsx` (used from `app/layout.tsx`) detects `/admin` and `/login` paths and skips the public header/footer/intro-loading chrome for them.
- `app/login/page.tsx` is a thin re-export of `app/admin/login/page.tsx` (kept so both `/login` and `/admin/login` resolve to the same form).

### Auth model (important gotcha)
- Auth is a custom cookie session, **not** middleware-gated. `lib/auth.ts` sets an httpOnly `admin_session_token` cookie (`setAdminSessionCookie`): base64url JSON payload (with a 7-day `exp`) + `.` + HMAC-SHA256 signature. `getAdminSessionUser` rejects any cookie whose signature doesn't verify or that has expired — never trust or parse the payload without that check. The HMAC key is `SESSION_SECRET` (set it in Vercel), else derived from `DATABASE_URL`.
- There is no `middleware.ts`. Route protection happens per-request inside each API route handler via `isAdminAuthenticated()` (see `app/api/crm/leads/route.ts`, `app/api/projects/route.ts` POST/PUT/DELETE, `app/api/upload/route.ts`, etc.) — GET on `/api/projects` and `/api/testimonials` is intentionally public (read-only, used by the public site).
- Admin *pages* under `app/admin/**` are not server-protected either; `app/admin/layout.tsx` does a client-side auth check by calling `/api/crm/leads` and redirecting if it 401s. When adding a new admin page/route, remember to call `isAdminAuthenticated()` yourself — it is not automatic.
- All `lib/auth.ts` session helpers (`isAdminAuthenticated`, `getAdminSessionUser`, `setAdminSessionCookie`, `clearAdminSessionCookie`) are **async** (`cookies()` returns a Promise since Next 15). Always `await` them — `if (!isAdminAuthenticated())` without `await` checks a Promise, which is always truthy, and silently lets every request through.
- Login (`authenticateAdminUser`): in production only a `User` row; in local dev `ADMIN_EMAIL` + `ADMIN_PASSWORD` from `.env.local` also work. There are **no hardcoded credentials** — the repo is public; never add a literal password. `LEAKED_PASSWORDS` lists passwords that were once committed and are always refused.
- Client invoice links are `/invoice/<invoiceNumber>?t=<token>` (`invoiceAccessToken` in `lib/auth.ts`); `GET /api/invoices/[id]` requires that token or an admin session.
- Passwords are hashed with Node's `crypto.pbkdf2Sync` (`lib/crypto.ts`): new hashes are `pbkdf2$600000$salt$hash`; legacy `salt:hash` (1000 iterations) still verifies. `scripts/set-admin-password.js` duplicates the hashing — keep them in sync.

### Data layer: Prisma/NeonDB replaced Firestore for projects
- `prisma/schema.prisma` defines `User`, `Lead` (+ `LeadNote`), `Project`, `Testimonial`, `ContactMessage`. The Prisma client is generated to the non-standard path `lib/generated/client` (not `node_modules/.prisma`), imported via `lib/prisma.ts` — always import the client from `@/lib/prisma`, not directly from `@prisma/client`. `lib/generated/client` is gitignored; run `npx prisma generate` after cloning or after schema changes.
- `app/api/projects/route.ts` is the single source of truth for project data on the public site now (`GET` supports `?permalink=`, `?category=`, `?featured=true`). If the DB is empty or unreachable it serves a hardcoded `FALLBACK_PROJECTS` array from the same file — keep that array in sync with `scripts/seed.js`'s `SEED_PROJECTS` if you add/change portfolio entries, since they're two independently-maintained copies of the same data.
- The `spotlight` flag on `Project` is exclusive: creating/updating a project with `spotlight: true` runs a raw `UPDATE "Project" SET "spotlight" = false` first (see POST/PUT in `app/api/projects/route.ts`) to enforce "only one spotlighted project at a time."
- `app/mywork/[projects]/page.tsx` (dynamic project detail) and the homepage showcase components (`components/homepage/featured-project.tsx`, `components/homepage/showcase-portfolios.tsx`, `components/ui/tabs.tsx`) all fetch `/api/projects` client-side rather than reading Firestore or JSON directly.

### Contact form flow
- `app/api/contact/route.ts` is the server route the public contact form posts to: it writes a `ContactMessage` row, creates a corresponding `Lead` row (so every contact submission shows up in the CRM leads pipeline), then sends a notification email via `lib/mailer.ts` (Mailtrap SMTP). DB and email failures are caught independently and don't fail the request — the route still returns success if the DB write fails but email succeeds, or vice versa.
- `components/ui/contactForm.tsx` (the older Web3Forms-based form) still posts directly to the Web3Forms API from the client as a separate/fallback path — the two contact mechanisms are not unified.

### Styling
- Tailwind utility classes are the default for layout/spacing; a handful of components with more complex/animated markup (`header`, `banner`, `loading-intro`) use co-located `*.module.scss` files instead. `next.config.mjs` adds `styles/` as a Sass include path even though no top-level `styles/` directory currently exists — don't assume it does. Web fonts (Plus Jakarta Sans, JetBrains Mono) are self-hosted with `next/font/google` in `app/layout.tsx`, exposed as `--font-sans` / `--font-mono` CSS variables (used by `body` in `globals.css` and Tailwind's `font-mono`) — don't reintroduce a Google Fonts `<link>` (it's render-blocking). Canvas code can't read CSS vars; resolve `getComputedStyle(document.body).fontFamily` instead (see `fuzzy-text.tsx`).
- `tailwind.config.ts` defines the site's custom color tokens (`primary`, `primary-accent`, `text-accent`, `accent-color`, `accent-color-slate`) and a plugin that mirrors every Tailwind color as a CSS variable (`--<color>`) on `:root` — use the custom tokens/CSS vars over hardcoded hex values to stay consistent with the existing theme. The admin CRM UI (`app/admin/**`) uses a shadcn/ui-style neutral zinc palette instead of the marketing tokens: reach for the hand-written primitives in `components/admin/ui.tsx` (`Button`/`buttonClass`, `Input`, `Label`, `Card*`, `Badge`, `Separator`) and plain `zinc-*` utilities, with `zinc-950` as the primary. The shadcn CLI is deliberately not installed (it would rewrite the Tailwind config/globals the public site depends on).

- **Motion system**: Lenis smooth scroll is mounted from `components/layout/smooth-scroll.tsx` via `LayoutShell` (public site only, not `/admin`). Reusable `motion-*` animation classes live at the bottom of `app/globals.css` (out-expo easing, transform/opacity only, CSS scroll timelines for scroll-linked effects, all disabled under `prefers-reduced-motion`). The header and footer are dark (`brand-ink`), so they render `<AnimatedLogo tone="dark" />`, which swaps the navy monogram for white via CSS variables. Inner pages (My Work, Case Studies, Blog, Arcade, and anything using `components/banner/banner.tsx`) share the dark editorial header `components/ui/page-hero.tsx` (`PageHero`, plus `heroSearchClass` / `heroChipClass` for search fields and filter chips inside it) — use it for new public pages instead of a bespoke hero. Tech-stack logos appear as motion in exactly three places, deliberately kept out of reading areas: the `TechGalaxy` (About skills, and as a `decorative` backdrop behind the homepage hero) and `FloatingStack` (`components/ui/floating-stack.tsx`, drifting logos behind the footer "Let's build." CTA and the 404 page).

### Page structure
- Follows buildforuser.com's structure in this site's own style. Homepage (`components/homepage/home-page.tsx`, a server component): hero → services → plugins → how I work → about → selected work → testimonials → engagement models → blog, closed by the footer CTA. Build new sections with `components/ui/section-head.tsx` (`SectionHead`); don't number section labels, since sections are shared between pages.
- `lib/site-nav.ts` is the single source for the header menus (`components/header/desktop-nav.tsx`, full-width panels), footer columns and homepage services grid. Menu links point at real pages, not `#` anchors, with labels that say what the page is about. Service links go to the `hire-uk-*` pages; the `/work/<stack>` hubs sit under Work.
- `lib/site-pages.ts` lists every fixed public page, grouped by section. It feeds both `sitemap.xml` (`app/sitemap.ts`) and the `/sitemap` page: add new public pages there once. Don't set `lastModified` to "now".
- `/pricing` is the home of `EngagementModels` + `ProjectEstimator` (`/pricing#project-estimator`). Don't append them, or the arcade games, to other pages; only the homepage (engagement cards) and the `hire-uk-*` landing pages repeat them.
- Portrait: `assets/images/rowell-portrait.jpg` (About, homepage) and `public/images/hero/rowell-portrait-avatar.webp` (hero badge).

### Misc
- **Google verification file**: `/googleXXXX.html` is served by `app/api/google-verification/[file]/route.ts` via a rewrite in `next.config.js`. Don't reintroduce a root-level dynamic route like `app/[googleFile]` — it swallowed every unknown URL and returned plain "Not Found" text instead of `app/not-found.tsx`.
- **SEO metadata**: use `pageMetadata()` / `seoTitle()` / `seoDescription()` from `lib/seo.ts` for every public page — they keep titles ≤60 chars (brand suffix only when it fits, returned as `absolute` to bypass the layout's `%s | Rowell Mark Blanca` template) and descriptions ≤155, and set the canonical + OG/Twitter cards (default image `public/og-default.jpg`). The root layout deliberately sets **no** canonical: every page must declare its own. Short Google titles for existing blog posts live in `SEO_TITLES` in `lib/blog.ts` (BlogPost has no SEO-title column).
- **Article pages** (blog posts `app/blog/[slug]/page.tsx`, case studies `components/case-study/case-study-view.tsx`) share a reading layout: a 720px column with `.case-study-content article-prose` typography (globals.css), a sticky "On this page" rail (`components/article/article-toc.tsx`, collapsible on phones) and `ShareButtons` / `AuthorCard` from `components/article/article-extras.tsx`. Blog posts are server-rendered from Markdown via `lib/markdown.tsx` (React elements, no innerHTML) using `getBlogPost` in `lib/blog.ts` (Prisma + `INITIAL_BLOG_POSTS` fallback); both detail routes pre-build their bundled entries and revalidate every 60s.
- **Plugin pages**: `/plugins` lists every plugin. `PLUGIN_CARDS` in `lib/plugins.ts` holds the card copy for the BuildForUser plugins, each with its own page; `CARD_FOR_FOLDER` maps a plugin project (`wp-content/plugins/<folder>` in its URL) to its card so it isn't listed twice, and links the project as a case study. Plugin projects without a card use `PLUGIN_META` or their own description. `app/plugins/[slug]/page.tsx` renders the pages from `lib/plugin-products.ts` (server only; keep it out of client components); `app/plugins/buildforuser-seo/page.tsx` is hand-built. Both use `HowItWorks` (`components/plugins/how-it-works.tsx`). The product facts come from `src/lib/site/content-defaults.ts` in the `buildforuser` repo and the plugins' readmes, but the copy is rewritten so the two sites don't compete with duplicate pages. Screenshots live in `public/images/plugins/<slug>/`. To add a plugin: a card, a product entry, screenshots and a menu link. `/work/wordpress-plugins` redirects to `/plugins`.
- **Showcase pages**: `/work` and `/work/[stack]` are tech-stack hubs built from `lib/stacks.ts` (each stack's `match` regex runs against project `technologies`, so admin projects land on the right hubs automatically; `stackForTech` links tech chips to them). `/results` reads headline figures and optional measured before/after metrics from `lib/impact.ts`: only add numbers that can be backed up, the section stays hidden while `PROJECT_METRICS` is empty. Career history lives in `lib/career.ts` (rendered by `components/about/career-timeline.tsx` on About). Server pages read projects through `getActiveProjects()` in `lib/projects.ts` (Prisma, then `FALLBACK_PROJECTS`). Case study pages show screenshots in `components/work/device-showcase.tsx` (laptop + phone auto-tour; plugins keep their own preview).
- **`components/ui/`** holds a set of animated/effect primitives adapted from the Aceternity UI pattern (background beams/boxes, hero parallax, lamp, moving border, tabs, accordion, floating navbar, plus newer additions like `contact-modal.tsx`, `portfolio-card.tsx`, `fuzzy-text.tsx`, `rotating-text.tsx`) — treat these as generic, reusable visual primitives, distinct from `components/homepage/` and `components/footer/`, which are page-section-specific compositions.
- **Path alias**: `@/*` maps to the repo root (see `tsconfig.json`), used throughout for imports (`@/components/...`, `@/assets/...`, `@/lib/...`).
- **Social links** (facebook/instagram/linkedin/git) are hardcoded inline in multiple components (`app/mywork/[projects]/page.tsx`, `components/footer/contact-form-section.tsx`) rather than shared from a single source — when updating a social URL, grep for all occurrences.
- File uploads (`app/api/upload/route.ts`, used by the admin projects/testimonials editors) go to Vercel Blob storage (`@vercel/blob` `put`), so they work on Vercel.
