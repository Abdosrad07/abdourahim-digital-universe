import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { plannedSections } from "@/i18n/sections";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

const STATIC_PUBLIC_ROUTES = new Set<string>(["about", "contact", "404"]);
const PLANNED_PUBLIC_ROUTES = new Set<string>(plannedSections);

function isAllowedPublicPath(segments: string[]): boolean {
  if (segments.length === 0) {
    return true;
  }

  const [locale, ...rest] = segments;

  if (locale !== "fr" && locale !== "en") {
    return false;
  }

  if (rest.length === 0) {
    return true;
  }

  if (rest.length > 1) {
    return false;
  }

  return STATIC_PUBLIC_ROUTES.has(rest[0]) || PLANNED_PUBLIC_ROUTES.has(rest[0]);
}

export function middleware(request: NextRequest) {
  return handleRequest(request);
}

async function handleRequest(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", /^\/en(\/|$)/.test(pathname) ? "en" : "fr");

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (!isAdmin) {
    const segments = pathname.split("/").filter(Boolean);

    if (!isAllowedPublicPath(segments)) {
      const locale = segments[0] === "en" ? "en" : "fr";
      const target = request.nextUrl.clone();
      target.pathname = `/${locale}/404`;
      target.search = "";

      // notFound() renders an empty shell on hard navigation (next.js#99287),
      // so unknown paths are rewritten to a real, localized 404 page.
      // Route metadata is skipped on 404 rewrites, so noindex is set here.
      const response = NextResponse.rewrite(target, {
        request: { headers: requestHeaders },
        status: 404,
      });
      response.headers.set("x-robots-tag", "noindex");
      return response;
    }

    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request: { headers: requestHeaders } });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLogin = pathname === "/admin/login";

  if (!isLogin && !user) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/admin/login";
    redirect.search = "";
    return NextResponse.redirect(redirect);
  }

  if (isLogin && user) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/admin/media";
    redirect.search = "";
    return NextResponse.redirect(redirect);
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
