// proxy.ts (place at the root of your Next.js project)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicPaths = [
  "/auth/login",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/verify-otp",
];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check for the token in cookies
  const token = request.cookies.get("waxi_dashboard_accessToken")?.value;
  console.log(token);

  if (!token) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    return NextResponse.redirect(url);
  }

  // Token exists → proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/overview",
    "/dashboard/users/list",
    "/dashboard/users/approvals",
    "/dashboard/raffles/system",
    "/dashboard/raffles/community",
    "/dashboard/raffles/approval",
    "/dashboard/earnings",
    "/dashboard/subscription",
    "/dashboard/settings",
  ],
};
