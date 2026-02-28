import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

    const isAuth = !!token
    const isAuthPage = req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/register")

    if (isAuthPage) {
        if (isAuth) {
            return NextResponse.redirect(new URL("/dashboard", req.url))
        }
        return null
    }

    // Protect Customer routes
    if (req.nextUrl.pathname.startsWith("/customer")) {
        if (!isAuth) return NextResponse.redirect(new URL("/login", req.url))
    }

    // Protect Business routes
    if (req.nextUrl.pathname.startsWith("/business")) {
        if (!isAuth) return NextResponse.redirect(new URL("/login", req.url))
        if (token.role !== "BUSINESS" && token.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/", req.url))
        }
    }

    // Protect Admin routes
    if (req.nextUrl.pathname.startsWith("/admin")) {
        if (!isAuth) return NextResponse.redirect(new URL("/login", req.url))
        if (token.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/", req.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard/:path*", "/dashboard", "/admin/:path*", "/login", "/register", "/business/:path*", "/customer/:path*"],
}
