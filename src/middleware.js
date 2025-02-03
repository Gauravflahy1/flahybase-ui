  import { NextResponse } from "next/server";
  import { decryptData } from "./utils/functions/encryption";
  import createMiddleware from "next-intl/middleware";
  import { routing } from "./i18n/routing";
  import { defaultLocale } from "./utils/constants";
import fetchWrapper from "./api/fetchWrapper";

  export function middleware( req) {
    const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
    const { pathname } = req.nextUrl;
    console.log('pathname', pathname)
    const locale = req.cookies.get("NEXT_LOCALE")?.value || defaultLocale; // Default to 'en' if locale is not found in cookies

    // Define route access based on role
    const routeRoles = {
      "/admin": "admin",
      "/user": "user",
      "/organization": "organization",
    };

    // Retrieve the token and user role from cookies
    const authTokenCookie = req.cookies.get("auth_token")?.value;
    const token =
      authTokenCookie && applicationEnvironment === "production"
        ? decryptData(authTokenCookie)
        : authTokenCookie || null;
    // const token = authTokenCookie

    const userTypeCookie = req.cookies.get("user_type")?.value;
    const userRole =
      userTypeCookie && applicationEnvironment === "production"
        ? decryptData(userTypeCookie)
        : userTypeCookie || null;
    // const userRole = userTypeCookie

    // Check if URL contains 'set-details'
    if (pathname.includes("/set-details")) {
      console.log('first')
      fetch("https://ipinfo.io/json").then(async (response) => {
        if (response.ok) {
          response.json().then((data) => {
            const checkLocationUrl = `/get-location/${data.ip}`;
            fetchWrapper(checkLocationUrl)
              .then((response) => {
                console.log('response4234234', response)
                if (response.status == 404) {
                  return NextResponse.redirect(new URL(`/${locale}?restricted=true`, req.url));
                }
                return NextResponse.next();
              })
              .catch(() => {
                return NextResponse.redirect(new URL(`/${locale}?restricted=true`, req.url));
              });
          });
        }
      });
  }


    const authRoutes = pathname.includes("/auth");
    // Handle unauthorized access based on missing token
    if (!token && !authRoutes) {
      const redirectRoute = Object.keys(routeRoles).find((route) =>
        pathname.includes(route)
      );
      if (redirectRoute) {
        return NextResponse.redirect(
          new URL(`${`/${locale}/${redirectRoute}/auth/login`}`, req.url)
        );
      }
    }

    // Handle redirects for role-based access when the user is logged in
    if (token && !authRoutes) {
      if (userRole) {
        const roleRoute = Object.keys(routeRoles).find((route) =>
          pathname.includes(route)
        );
        const requiredRole = routeRoles[roleRoute];

        // If the user doesn't match the required role, redirect to the appropriate login page
        if (roleRoute && userRole !== requiredRole) {
          return NextResponse.redirect(
            new URL(
              `${roleRoute === "/user"
                ? `/${locale}/auth/login`
                : `/${locale}${roleRoute}/auth/login`
              }`,
              req.url
            )
          );
        }
      }
    }

    // Prevent logged-in users from accessing the login page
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

    // Handle internationalized paths using next-intl
    const intlMiddleware = createMiddleware(routing);
    const intlResponse = intlMiddleware(req);

    if (intlResponse) {
      return intlResponse;
    }

    // Allow the request to proceed if all checks pass
    return NextResponse.next();
  }

  // Apply the middleware to protected paths
  export const config = {
    matcher: [
      "/",
      "/(en|hi|bn|mr|ta|te|gu|ur|pa|kn|or|ml)/:path*", // Intl paths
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
