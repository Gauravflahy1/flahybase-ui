import { NextResponse } from "next/server";
import { decryptData } from "./utils/functions/encryption";
import { defaultLocale, localstorageKeys } from "./utils/constants";
import { patientRoutes } from "./utils/routes";

export function middleware(req) {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const { pathname } = req.nextUrl;

  // Define route access based on role
  const routeRoles = {
    "/admin": "admin",
    "/user": "user",
    "/organization": "organization",
  };

  // Retrieve token and user role from cookies
  const authTokenCookie = req.cookies.get("auth_token")?.value;
  const loginId = req.cookies.get(localstorageKeys.loginUserId)?.value;

  const token =
    authTokenCookie && applicationEnvironment === "production"
      ? decryptData(authTokenCookie)
      : authTokenCookie || null;

  const userTypeCookie = req.cookies.get("user_type")?.value;
  const userRole =
    userTypeCookie && applicationEnvironment === "production"
      ? decryptData(userTypeCookie)
      : userTypeCookie || null;

  const authRoutes = pathname.includes("/auth");

  // Redirect unauthenticated users trying to access protected routes
  if (!token && !authRoutes) {
    const redirectRoute = Object.keys(routeRoles).find((route) =>
      pathname.includes(route)
    );

    if (redirectRoute) {
      return NextResponse.redirect(
        new URL(`${redirectRoute}/auth/login`, req.url)
      );
    }
  }

  // Redirect users with wrong roles
  // if (token && !authRoutes) {
  //   if (userRole) {
  //     const roleRoute = Object.keys(routeRoles).find((route) =>
  //       pathname.includes(route)
  //     );
  //     const requiredRole = routeRoles[roleRoute];

  //     if (roleRoute && userRole !== requiredRole) {
  //       return NextResponse.redirect(
  //         new URL(
  //           roleRoute === "/user"
  //             ? `/auth/login`
  //             : `${roleRoute}/auth/login`,
  //           req.url
  //         )
  //       );
  //     }
  //   }
  // }

  // Prevent logged-in users from accessing login pages
  if (token && userRole && authRoutes) {
    const redirectPath = {
      admin: "/admin/dashboard",
      user: "/user/dashboard",
      organization: "/organization/dashboard",
    };
    if (redirectPath[userRole]) {
      return NextResponse.redirect(new URL(redirectPath[userRole], req.url));
    }
  }

  // Redirect users trying to access OTP verification directly without login ID
  if (pathname.includes(patientRoutes.verifyOtp) && !loginId) {
    return NextResponse.redirect(new URL(`/user/auth/login`, req.url));
  }

  return NextResponse.next();
}

// Updated matcher (locale paths removed)
export const config = {
  matcher: [
    "/",
    "/admin/:path*",
    "/user/:path*",
    "/organization/:path*",
    "/auth/otp-verify",
    "/terms-condition",
    "/privacy-policy",
    "/waiver",
    "/sitemap",
  ],
};
