import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const isAuth = !!token;
    const isAuthPage = req.nextUrl.pathname.startsWith("/portal") && req.nextUrl.pathname === "/portal";
    const isRegisterPage = req.nextUrl.pathname.startsWith("/auth/register");

    // If user is on login/register page and is already authenticated, redirect to dashboard
    if (isAuthPage || isRegisterPage) {
        if (isAuth) {
            return NextResponse.redirect(new URL("/portal/dashboard", req.url));
        }
        return null;
    }

    // If user is not authenticated and trying to access protected route
    if (!isAuth) {
        let from = req.nextUrl.pathname;
        if (req.nextUrl.search) {
            from += req.nextUrl.search;
        }

        return NextResponse.redirect(
            new URL(`/portal?from=${encodeURIComponent(from)}`, req.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/portal/:path*", "/auth/register"],
};
