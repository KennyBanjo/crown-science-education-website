import { NextResponse } from "next/server";
import { MANAGE_COOKIE, readToken } from "@/lib/independent-study/manage-link";

/**
 * Where the private link in a parent's email lands. It moves the link into a cookie
 * and redirects, so browser history and analytics never hold the link itself.
 */
export function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("plan");
  const response = new NextResponse(null, {
    status: 303,
    headers: { Location: "/independent-study/manage", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
  response.cookies.set(MANAGE_COOKIE, readToken(token) && token ? token : "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/independent-study/manage",
    maxAge: 60 * 60,
  });
  return response;
}
