import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The site is French only: /en/* and paths without a language go to /fr/*.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/fr" ||
    pathname.startsWith("/fr/") ||
    pathname === "/sitemap.xml" ||
    pathname.startsWith("/opengraph-image") ||
    /\.(?:jpg|jpeg|png|gif|svg|ico|webp|woff2?|ttf)$/.test(pathname)
  )
    return;

  const path = pathname.replace(/^\/en(?=\/|$)/, "");
  request.nextUrl.pathname = path === "/" ? "/fr" : `/fr${path}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|favicon).*)"],
};
