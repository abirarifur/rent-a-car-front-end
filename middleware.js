import { NextResponse } from "next/server";

export async function middleware(req) {
  const { cookies } = req;
  const token = cookies.get("Authorization");

  if (!token) {
    return NextResponse.redirect(new URL("/admin-login", req.url));
  } else {
    return NextResponse.next();
  }
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/admin/:path*", "/api/v1/:path*"],
};
