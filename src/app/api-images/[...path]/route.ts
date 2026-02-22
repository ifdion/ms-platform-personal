import { NextRequest, NextResponse } from "next/server";

const IMAGE_PROXY_ORIGIN =
  process.env.IMAGE_PROXY_ORIGIN ?? "https://picture.rumah123.com";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;

  // Reject path traversal attempts
  if (path.some((segment) => segment === ".." || segment.includes("\0"))) {
    return new NextResponse(null, { status: 400 });
  }

  const upstreamPath = path.join("/");
  const { searchParams } = request.nextUrl;
  const quality = searchParams.get("q");

  const upstreamUrl = new URL(`/${upstreamPath}`, IMAGE_PROXY_ORIGIN);
  if (quality) upstreamUrl.searchParams.set("q", quality);

  let upstream: Response;
  try {
    upstream = await fetch(upstreamUrl.toString(), {
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }

  if (!upstream.ok) {
    return new NextResponse(null, { status: upstream.status });
  }

  const contentType = upstream.headers.get("content-type") ?? "";
  if (!contentType.startsWith("image/")) {
    return new NextResponse(null, { status: 415 });
  }

  const headers = new Headers();
  headers.set("Content-Type", contentType);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) headers.set("Content-Length", contentLength);

  return new NextResponse(upstream.body, { status: 200, headers });
}
