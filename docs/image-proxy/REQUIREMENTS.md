# Image Proxy

## Problem

Property images are served from `picture.rumah123.com`. We need to proxy them through our own domain so that:

1. Images appear to be served from the tenant's domain (branding / SEO)
2. We control caching, quality, and watermark behavior via query params
3. The origin URL is not exposed to the end user

## Source Format

The core-service returns media objects with a `formatUrl` template:

```
https://picture.rumah123.com/r123-images/{width}x{height}-{scale}/customer/1875028/6da7e07941e503938e5d640823a6e906.jpg
```

## Proxied URL Format

```
/api-images/<upstream-path>?noWatermark&q=75
```

### Example

| Field | Value |
|---|---|
| **formatUrl** | `https://picture.rumah123.com/r123-images/{width}x{height}-{scale}/customer/1875028/hash.jpg` |
| **Resolved** (1080x720-fit) | `https://picture.rumah123.com/r123-images/1080x720-fit/customer/1875028/hash.jpg` |
| **Proxied** | `/api-images/r123-images/1080x720-fit/customer/1875028/hash.jpg?q=75` |

## Query Parameters

| Param | Type | Description |
|---|---|---|
| `q` | `number` (1-100) | Image quality. Default: `75` |
| `noWatermark` | flag (no value) | Strip watermark param forwarded to upstream |

## Middleware Compatibility

The existing `proxy.ts` middleware matcher already excludes paths starting with `api`:

```
"/((?!api|_next|[\\w-]+\\.\\w+).*)"
```

Since `/api-images` starts with `api`, it is **already excluded** from the tenant rewrite. No changes to `proxy.ts` are needed.

## Implementation Plan

### 1. Next.js Route Handler

**File:** `src/app/api-images/[...path]/route.ts`

- Accepts `GET` requests
- Extracts the `[...path]` segments and joins them to reconstruct the upstream path
- Builds the upstream URL: `https://picture.rumah123.com/<path>`
- Forwards supported query params (`noWatermark`, `q`) to the upstream if applicable
- Fetches the image from upstream
- Returns the image with:
  - Original `Content-Type` header from upstream
  - `Cache-Control: public, max-age=31536000, immutable` (images are content-addressed by hash)
  - Appropriate `Content-Length`

### 2. Frontend Utility

**File:** `src/module/image-proxy/index.ts`

A helper function to convert a `formatUrl` into a proxied URL:

```ts
/**
 * Resolves a formatUrl template into a proxied image path.
 *
 * @example
 * proxyImageUrl(
 *   "https://picture.rumah123.com/r123-images/{width}x{height}-{scale}/customer/123/hash.jpg",
 *   { width: 1080, height: 720, scale: "fit", quality: 75 }
 * )
 * // => "/api-images/r123-images/1080x720-fit/customer/123/hash.jpg?q=75"
 */
export function proxyImageUrl(
  formatUrl: string,
  options: { width: number; height: number; scale?: string; quality?: number }
): string
```

- Strips the `https://picture.rumah123.com/` origin prefix
- Replaces `{width}`, `{height}`, `{scale}` placeholders
- Prepends `/api-images/`
- Appends `?q=<quality>` if specified

### 3. Environment Variable

| Variable | Description |
|---|---|
| `IMAGE_PROXY_ORIGIN` | Upstream origin. Default: `https://picture.rumah123.com` |

This keeps the upstream origin configurable without code changes.

## Target Implementation: Components

### PropertyArchiveSection (`src/module/page-builder/components/PropertyArchiveSection.tsx`)

**Current behavior:** `mapProperty()` extracts the raw `formatUrl` or `mediaUrl` and stores it as `imageUrl` in the `PropRow` type. All design variants (`PropertyCard`, `PropertyList`, `PropertyMapGrid`, `PropertyMasonry`, `PropertyFeaturedCarousel`) render it directly via `<img src={prop.imageUrl}>`.

**Problem:** The `formatUrl` still contains `{width}x{height}-{scale}` placeholders — it is a template, not a resolved URL. The raw `mediaUrl` points to the external `picture.rumah123.com` origin.

**Changes:**

1. Import `proxyImageUrl` from `@/module/image-proxy`
2. In `mapProperty()`, resolve the `formatUrl` via `proxyImageUrl()` with card-appropriate dimensions:

```ts
// Current
imageUrl: photo?.mediaInfo?.[0]?.formatUrl ?? photo?.mediaInfo?.[0]?.mediaUrl ?? null,

// Updated
imageUrl: photo?.mediaInfo?.[0]?.formatUrl
  ? proxyImageUrl(photo.mediaInfo[0].formatUrl, { width: 480, height: 320, scale: "fit", quality: 75 })
  : null,
```

3. No changes needed to the rendering templates — they already use `<img src={prop.imageUrl}>`.

### PropertyGallerySection (`src/module/page-builder/components/PropertyGallerySection.tsx`)

**Current behavior:** `imagesFromProperty()` extracts `formatUrl` or `mediaUrl` from each media info entry and stores it as `url` in the `GalleryImage` type. All design variants (`GalleryGrid`, `GalleryCarousel`, `GalleryMasonry`, `GalleryHeroThumbs`, `GalleryFullscreen`) render it via the `GalleryPlaceholder` component using `<img src={url}>`.

**Problem:** Same as above — raw `formatUrl` templates and exposed external origin.

**Changes:**

1. Import `proxyImageUrl` from `@/module/image-proxy`
2. In `imagesFromProperty()`, resolve each image URL:

```ts
// Current
url: info?.formatUrl ?? info?.mediaUrl ?? null,

// Updated
url: info?.formatUrl
  ? proxyImageUrl(info.formatUrl, { width: 1080, height: 720, scale: "fit", quality: 75 })
  : null,
```

3. Optionally generate a second `thumbUrl` for thumbnail contexts (hero+thumbs, carousel dots):

```ts
thumbUrl: info?.formatUrl
  ? proxyImageUrl(info.formatUrl, { width: 250, height: 160, scale: "fit", quality: 60 })
  : null,
```

4. Update `GalleryImage` type to include `thumbUrl`:

```ts
type GalleryImage = { id: string; label: string; url: string | null; thumbUrl: string | null; aspect: string };
```

5. Use `thumbUrl` in `GalleryHeroThumbs` for the thumbnail strip and `GalleryCarousel` for small previews.

### PropertyDetailSection (`src/module/page-builder/components/PropertyDetailSection.tsx`)

**Current behavior:** All gallery areas are static placeholders (`"Property Gallery"`, `"Gallery"` text) — no actual images rendered.

**Changes:**

1. Import `proxyImageUrl`, `IMAGE_PRESETS`, and `MediaType`
2. Add `heroImage: string | null` and `images: string[]` fields to `PropDetail` type
3. In `mapProperty()`, extract and proxy all photo media:

```ts
const photos = p.medias?.filter((m) => m?.mediaType === MediaType.Regular || m?.mediaTypeId === 1) ?? [];
const allImages = photos.flatMap((m) =>
  (m?.mediaInfo ?? [])
    .filter((info) => info?.formatUrl)
    .map((info) => proxyImageUrl(info.formatUrl, IMAGE_PRESETS.gallery))
);
// heroImage = allImages[0], images = allImages
```

4. Replace placeholder divs in all 5 design variants with conditional image rendering:
   - If `heroImage` is present: render `<img src={heroImage}>` with `object-cover`
   - Otherwise: retain the existing placeholder text

Affected placeholder locations:
- Design1 (Classic Stacked) — full-width hero banner
- Design2 (Sidebar) — left column gallery area
- Design3 (Tabbed) — top banner
- Design4 (Full-Width Bands) — top banner
- Design5 (Compact Card) — card header image

### Image Size Presets

To keep sizes consistent and avoid scattering magic numbers:

```ts
// src/module/image-proxy/index.ts

export const IMAGE_PRESETS = {
  /** Property card thumbnail in archive grids/lists (480x320) */
  card: { width: 480, height: 320, scale: "fit", quality: 75 },
  /** Gallery full-size image (1080x720) */
  gallery: { width: 1080, height: 720, scale: "fit", quality: 75 },
  /** Gallery thumbnail strip (250x160) */
  thumb: { width: 250, height: 160, scale: "fit", quality: 60 },
  /** Fullscreen / hero banner (1920x1080) */
  hero: { width: 1920, height: 1080, scale: "fit", quality: 80 },
} as const;
```

Usage in components:

```ts
import { proxyImageUrl, IMAGE_PRESETS } from "@/module/image-proxy";

// Archive card
proxyImageUrl(formatUrl, IMAGE_PRESETS.card)

// Gallery
proxyImageUrl(formatUrl, IMAGE_PRESETS.gallery)
```

## Security Considerations

- The route handler should **only** proxy requests to the configured `IMAGE_PROXY_ORIGIN` (prevent open-proxy abuse)
- Validate that the path does not contain `..` or other traversal patterns
- Set a reasonable timeout on the upstream fetch (e.g. 10s)
- Return `404` if upstream returns non-2xx
- Only proxy image content types (`image/*`)
