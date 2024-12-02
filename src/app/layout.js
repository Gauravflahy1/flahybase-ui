  import localFont from "next/font/local";
  import DashboardLayout from "../components/shared/DashboardLayout"; // Adjust the path
  import "./globals.css";
  import { cookies } from "next/headers";
  import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
  import ToastProvider from "@/components/shared/ToastProvider";
  import { decryptData } from "@/utils/functions/encryption";
  import { userTypes } from "@/utils/constants";
  import UserDashboardLayout from "@/components/user/UserDashboardLayout";
  import { NextIntlClientProvider } from "next-intl";
  import { getLocale, getMessages } from "next-intl/server";
  import FirebaseMessaging, { fetchToken } from "@/firebaseConfig";
  import { login } from "@/actions/login";

  const geistSans = localFont({
    src: "./fonts/GeistVF.woff",
    variable: "--font-geist-sans",
    weight: "100 900",
  });
  const geistMono = localFont({
    src: "./fonts/GeistMonoVF.woff",
    variable: "--font-geist-mono",
    weight: "100 900",
  });

  export const metadata = {
    title: "FlahyRecovery",
    description: "Enabling Precision with AI",
  };

  export default async function RootLayout({ children, params }) {
    const locale = await getLocale();

    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages();

    const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;

    const authTokenCookie = cookies().get("auth_token")?.value;
    const authToken =
      authTokenCookie && applicationEnvironment === "production"
        ? decryptData(authTokenCookie)
        : authTokenCookie || null;
    // const authToken = authTokenCookie;
    const userTypeCookie = cookies().get("user_type")?.value;
    const userType =
      userTypeCookie && applicationEnvironment === "production"
        ? decryptData(userTypeCookie)
        : userTypeCookie || null;
    // const userType = userTypeCookie;

<<<<<<< HEAD
    return (
      <html lang={locale}>
        <head>
        <link rel="icon" href="/images/favicon.ico" />
        </head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <NextIntlClientProvider messages={messages}>
            <ToastProvider />
            <FirebaseMessaging />
            {children}
          </NextIntlClientProvider>
        </body>
      </html>
    );
  }
=======
  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages} locale={locale || "en"}>
          <ToastProvider />
          <FirebaseMessaging />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
>>>>>>> 89191c965238e706204cd8c5e091e4566f84d802
