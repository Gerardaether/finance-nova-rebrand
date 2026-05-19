import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Only set the default locale cookie if user hasn't set a preference yet
  const existingLocale = request.cookies.get("fn-locale");
  if (!existingLocale) {
    const country = request.headers.get("x-vercel-ip-country") ?? "ES";
    const locale = country === "ES" ? "es" : "en";
    response.cookies.set("fn-locale", locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon|api).*)"],
};
