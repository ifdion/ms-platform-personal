# Sitemap & Robots.txt — Requirements

## Overview

Each project domain must serve its own `robots.txt` and `sitemap.xml` at the root path.
These are per-tenant resources driven by CMS data from the `Project` and `Page` models.

---

## Functional Requirements

### 1. `robots.txt` — Per-Domain

| # | Requirement |
|---|-------------|
| FR-1 | `GET /{domain}/robots.txt` (proxied as `GET /robots.txt` on the tenant domain) must be served dynamically. |
| FR-2 | The content is sourced from the `robots` field on the `Project` model (`Project.robots: String` — already defined in `ms-cms-gql.ts`). |
| FR-3 | If `Project.robots` is null/empty, a safe default must be returned (e.g. `User-agent: *\nAllow: /`). |
| FR-4 | The response `Content-Type` must be `text/plain`. |
| FR-5 | The response must append `Sitemap: https://{domain}/sitemap.xml` at the end of the robots content. |

### 2. `sitemap.xml` — Per-Domain (Phase 1)

| # | Requirement |
|---|-------------|
| FR-6 | `GET /{domain}/sitemap.xml` (proxied as `GET /sitemap.xml` on the tenant domain) must be served dynamically. |
| FR-7 | Phase 1: the sitemap includes all published `Page` records that belong to the `Project` (via `Project.pages`). |
| FR-8 | Each `<url>` entry uses `Page.path` to construct the full URL: `https://{domain}{page.path}`. |
| FR-9 | Pages with a `redirectCode` set (`http307`, `http308`) must be **excluded** from the sitemap. |
| FR-10 | Only `publishedAt != null` pages are included. |
| FR-11 | `<lastmod>` is populated from `Page.updatedAt` in `YYYY-MM-DD` format. |
| FR-12 | The response `Content-Type` must be `application/xml`. |

---

## Non-Functional Requirements

| # | Requirement |
|---|-------------|
| NFR-1 | Both endpoints must be cacheable (short TTL, e.g. 5–60 min via HTTP cache headers or Redis). |
| NFR-2 | Response time must be < 500 ms under normal load (leverage existing Redis module). |
| NFR-3 | Domain resolution must reuse the existing multi-tenant proxy mechanism (`src/proxy.ts`). |
| NFR-4 | No new external dependencies required for Phase 1. |

---

## Data Model

### `Project.robots` (existing field)

```ts
// src/module/codegen/ms-cms-gql.ts — Project type
robots?: Maybe<Scalars['String']['output']>;
```

- Contains the raw `robots.txt` body as a plain-text string.
- Managed via the CMS (Strapi) admin UI per project.
- Example value:
  ```
  User-agent: *
  Disallow: /private/
  ```

### Pages used for sitemap

```ts
// Project.pages — already defined
pages: Array<Maybe<Page>>;

// Page fields used
Page.path        // → <loc>
Page.updatedAt   // → <lastmod>
Page.publishedAt // → filter: must be non-null
Page.redirectCode // → filter: must be null
```

---

## Implementation

### Data fetching

| Module | Purpose |
|---|---|
| `src/module/ms-cms/getProject.ts` | Fetches `Project.robots` for `robots.txt`. Already includes the `robots` field. |
| `src/module/ms-cms/getProjectSitemapData.ts` | Fetches published, non-redirect pages (`path`, `updatedAt`) for `sitemap.xml`. Uses `$request: ProjectFiltersInput!` variable convention required by `cmsQuery`. |

### Routes

| Route (Next.js App Router) | Served as on tenant domain |
|---|---|
| `src/app/projects/[domain]/robots.txt/route.ts` | `/robots.txt` |
| `src/app/projects/[domain]/sitemap.xml/route.ts` | `/sitemap.xml` |

### Proxy

`src/proxy.ts` matcher includes `/robots.txt` and `/sitemap.xml` explicitly alongside the general path pattern, so these extension-bearing paths are not excluded by the static-file exclusion rule.

```ts
matcher: [
  "/((?!api|_next|[\\w-]+\\.\\w+).*)", // general pages
  "/robots.txt",                         // tenant robots
  "/sitemap.xml",                        // tenant sitemap
]
```

### Cache

Both routes return `Cache-Control: public, max-age=3600, stale-while-revalidate=86400`.

---

## User Stories

**As a project owner**, I want my domain's `robots.txt` to reflect the directives I configured in the CMS, so that search engines respect my crawl preferences.

**As a project owner**, I want my domain's `sitemap.xml` to automatically list all my published pages, so that search engines can discover and index my content without manual effort.

**As an SEO manager**, I want the sitemap to exclude redirect pages, so that crawlers are not led to non-canonical URLs.

**As a developer**, I want sitemap and robots.txt generation to reuse existing data-fetching infrastructure (core-service / GraphQL), so that I don't introduce new data sources in Phase 1.

---

## Acceptance Criteria

- [x] `GET /robots.txt` on a tenant domain returns the CMS-configured content + sitemap reference line.
- [x] `GET /robots.txt` returns a safe default when `Project.robots` is empty.
- [x] `GET /sitemap.xml` returns valid XML with one `<url>` per published, non-redirect page.
- [x] Sitemap URLs use the correct tenant domain as origin.
- [x] Pages with `redirectCode` are absent from the sitemap.
- [x] Both responses include appropriate `Content-Type` headers.
- [x] Both responses include `Cache-Control` headers.

---

## Out of Scope (Phase 1)

- Sitemap index files (multi-sitemap splitting for large page counts)
- Image sitemaps
- `<changefreq>` or `<priority>` elements
- Sitemap auto-submission to search engines
- `robots.txt` per-page overrides

---

## Open Questions

| # | Question | Owner |
|---|---|---|
| OQ-1 | Should the sitemap include pages with `theme` overrides or only default-themed pages? | Product |
| OQ-2 | Is 1 hour cache TTL acceptable, or does content freshness require a shorter window? | Infra |
| OQ-3 | Should sitemap entries include `Page.title` as a `<xhtml:title>` extension? | SEO |
| OQ-4 | Is there a max page count after which a sitemap index should be used (Phase 2 trigger)? | Product |
| OQ-5 | Should `Project.robots` support template variables (e.g. `{{domain}}`) for dynamic content? | Product |
