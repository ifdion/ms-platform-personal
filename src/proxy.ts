import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host") || "";
  const pathname = url.pathname;

  let domain: string | undefined = host;

  // 1️⃣ DEV: /project-1/about-us
  if (process.env.NODE_ENV === "development") {
    const [_, maybeTenant, ...rest] = pathname.split("/");
    domain = maybeTenant;
    url.pathname = "/" + rest.join("/");
  }

  // 2️⃣ STAGING: project-1.staging.domain.com
  // else if (host.endsWith(".staging.domain.com")) {
  //   domain = host.split(".")[0];
  // }

  // 3️⃣ PROD subdomain: project-1.domain.com
  else if (host.endsWith(".ddo.my.id")) {
    domain = host.split(".")[0];
  }

  // 4️⃣ PROD custom domain: project-1.com
  else {
    domain = host;
  }

  if (!domain || host.startsWith("localhost")) return NextResponse.next();

  // Rewrite to internal structure
  url.pathname = `/projects/${domain}${url.pathname}`;

  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    /*
     * Match all paths except for:
     * 1. /api routes
     * 2. /_next (Next.js internals)
     * 3. static root files inside /public (e.g. /favicon.ico)
     */
    "/((?!api|_next|[\\w-]+\\.\\w+).*)",
    // Explicitly include tenant-served root files
    "/robots.txt",
    "/sitemap.xml",
  ],
};
