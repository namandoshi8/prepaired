import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/utils/jwt";

const PROTECTED = ["/dashboard", "/forum"];
const AUTH_PAGES = ["/sign-in", "/sign-up"];

const matches = (path, prefixes) =>
  prefixes.some((p) => path === p || path.startsWith(`${p}/`));

// Design concepts live at /concepts/<a|b|c>/... with their own sign-in and dashboard.
const CONCEPT = /^\/concepts\/([abc])(\/.*)?$/;

export default async function middleware(req) {
  const { pathname, search } = req.nextUrl;
  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  const concept = pathname.match(CONCEPT);
  if (concept) {
    const base = `/concepts/${concept[1]}`;
    const rest = concept[2] ?? "/";
    if (!session && matches(rest, PROTECTED)) {
      const url = new URL(`${base}/sign-in`, req.url);
      url.searchParams.set("redirectTo", pathname + search);
      const res = NextResponse.redirect(url);
      res.cookies.delete(SESSION_COOKIE);
      return res;
    }
    if (session && matches(rest, AUTH_PAGES)) {
      return NextResponse.redirect(new URL(`${base}/dashboard`, req.url));
    }
    return NextResponse.next();
  }

  if (!session && matches(pathname, PROTECTED)) {
    const url = new URL("/sign-in", req.url);
    url.searchParams.set("redirectTo", pathname + search);
    const res = NextResponse.redirect(url);
    res.cookies.delete(SESSION_COOKIE); // clear expired/invalid token
    return res;
  }

  if (session && matches(pathname, AUTH_PAGES)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
