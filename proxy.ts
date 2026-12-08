import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["fr", "ar"] as const;

function preferredLocale(request: NextRequest): (typeof LOCALES)[number] {
  const cookie = request.cookies.get("lang")?.value;
  if (cookie === "fr" || cookie === "ar") return cookie;
  const header = request.headers.get("accept-language") ?? "";
  // Pick the first language range we support, honouring q-order as sent.
  const ranges = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranges) {
    if (tag.startsWith("ar")) return "ar";
    if (tag.startsWith("fr")) return "fr";
  }
  return "fr";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API, admin and any file with an extension.
  matcher: ["/((?!_next|api|admin|.*\\..*).*)"],
};
