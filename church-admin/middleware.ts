import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE_NAME = "church_admin_session";

function getSecretKey() {
  const secret = process.env.SESSION_SECRET ?? "";
  return new TextEncoder().encode(secret);
}

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  let isLoggedIn = false;
  if (token) {
    try {
      await jwtVerify(token, getSecretKey());
      isLoggedIn = true;
    } catch {
      isLoggedIn = false;
    }
  }

  if (!isLoggedIn) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Only run this check for pages under /admin — everything else stays public.
export const config = {
  matcher: ["/admin/:path*"],
};
