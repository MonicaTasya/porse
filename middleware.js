import { NextResponse } from "next/server";

export function middleware(request) {
  try {
    const url = request.nextUrl.clone();
    const path = url.pathname;

    // Set comingSoon to false to disable the middleware
    const comingSoon = false;

    if (comingSoon !== true) {
      if (path === "/coming-soon" || path === "/coming-soon/") {
        const fallbackUrl = url.clone();
        fallbackUrl.pathname = "/not-found";
        return NextResponse.rewrite(fallbackUrl);
      }
      return NextResponse.next();
    }

    if (
      path === "/not-found" ||
      path.startsWith("/_next") ||
      path.startsWith("/api") ||
      path.startsWith("/static") ||
      path.includes(".")
    ) {
      return NextResponse.next();
    }

    // Normalize path by removing a trailing slash (except for root)
    const normalizedPath = path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;

    // If the request path matches a navbar route (or starts with it), rewrite to /coming-soon
    const navbarPaths = [
      "/",
      "/klasemen",
      "/jadwal",
      "/kontingen",
      "/cabang-lomba",
      "/galeri",
      "/faq",
      "/permainan",
    ];

    for (const p of navbarPaths) {
      if (normalizedPath === p || normalizedPath.startsWith(p + "/")) {
        url.pathname = "/coming-soon";
        return NextResponse.rewrite(url);
      }
    }

    // For any other path, rewrite to /not-found
    url.pathname = "/not-found";
    return NextResponse.rewrite(url);
  } catch (err) {
    return NextResponse.next();
  }
}

export const config = {
  matcher: "/:path*",
};
