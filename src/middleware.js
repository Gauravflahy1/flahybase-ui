// middleware.js
import { NextResponse } from "next/server";

export function middleware(req) {
    const { pathname } = req.nextUrl;

    // Define role-based route access
    const adminRoutes = pathname.startsWith("/admin");
    const userRoutes = pathname.startsWith("/user");
    const organizationRoutes = pathname.startsWith("/organization");
    const authRoutes = pathname.includes("/auth");



    // Retrieve the token from cookies
    const token = req.cookies.get("auth_token")?.value; // Replace 'token' with the actual cookie name if different

    // Redirect to login if no token
    if (!token && !authRoutes) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    // Example of basic role checking logic (adjust as needed for your app)
    // Assume that user roles can be stored in a cookie named "role"
    const userRole = req.cookies.get("user_type")?.value; // Adjust if role information is stored elsewhere

    // Check access based on user roles and route paths
    if (adminRoutes && userRole !== "admin" && !authRoutes) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    if (userRoutes && userRole !== "user" && !authRoutes) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    if (organizationRoutes && userRole !== "organization" && !authRoutes) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    // Allow access if the role matches
    return NextResponse.next();
}

// Apply the middleware to protected paths
export const config = {
    matcher: ["/admin/:path*", "/user/:path*", "/organization/:path*"],
};
