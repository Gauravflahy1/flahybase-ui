import localFont from "next/font/local";
import "./globals.css";
import { cookies } from "next/headers";
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
import ToastProvider from "@/components/shared/ToastProvider";
import { decryptData } from "@/utils/functions/encryption";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import FirebaseMessaging, { fetchToken } from "@/firebaseConfig";
import { AppContextWrapper } from "@/context";
import { defaultLocale } from "@/utils/constants";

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
  title: "FlahyRecovery™",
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

  return (
    <html lang={locale}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-NTYD0H3E0C"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-NTYD0H3E0C');
            `,
          }}
        />
        <link rel="icon" href="/images/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppContextWrapper>
          <NextIntlClientProvider messages={messages} locale={locale || defaultLocale}>
            <ToastProvider />
            <FirebaseMessaging />
            {children}
          </NextIntlClientProvider>
        </AppContextWrapper>
      </body>
    </html>
  );
}
