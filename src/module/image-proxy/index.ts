const IMAGE_PROXY_ORIGIN =
  process.env.IMAGE_PROXY_ORIGIN ?? "https://picture.rumah123.com";

export type ImageProxyOptions = {
  width: number;
  height: number;
  scale?: string;
  quality?: number;
};

export const IMAGE_PRESETS = {
  /** Property card thumbnail in archive grids/lists (480x320) */
  card: { width: 480, height: 320, scale: "fit", quality: 75 },
  /** Gallery full-size image (1080x720) */
  gallery: { width: 1080, height: 720, scale: "fit", quality: 75 },
  /** Gallery thumbnail strip (250x160) */
  thumb: { width: 250, height: 160, scale: "fit", quality: 60 },
  /** Fullscreen / hero banner (1920x1080) */
  hero: { width: 1920, height: 1080, scale: "fit", quality: 80 },
} as const satisfies Record<string, ImageProxyOptions>;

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
  options: ImageProxyOptions,
): string {
  const { width, height, scale = "fit", quality = 75 } = options;

  const resolved = formatUrl
    .replace("{width}", String(width))
    .replace("{height}", String(height))
    .replace("{scale}", scale);

  const upstreamPath = resolved.startsWith(IMAGE_PROXY_ORIGIN)
    ? resolved.slice(IMAGE_PROXY_ORIGIN.length)
    : resolved.replace(/^https?:\/\/[^/]+/, "");

  const path = upstreamPath.startsWith("/") ? upstreamPath : `/${upstreamPath}`;

  return `/api-images${path}?q=${quality}`;
}
