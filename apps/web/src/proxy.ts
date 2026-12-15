import { NextResponse, type NextRequest } from "next/server";

const LOCALE_PATTERN = /^\/(zh|en)(\/|$)/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/art") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    /\.[a-z0-9]+$/i.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (LOCALE_PATTERN.test(pathname)) return NextResponse.next();

  const cookieLocale = request.cookies.get("ewc-locale")?.value;
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const locale =
    cookieLocale === "zh" || cookieLocale === "en"
      ? cookieLocale
      : /^en\b/i.test(acceptLanguage) || acceptLanguage.includes(",en")
        ? "en"
        : "zh";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|art|.*\\..*).*)"],
};
