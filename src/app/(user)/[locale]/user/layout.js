"use client";

import Header from "@/components/shared/Header";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";

export default function DashboardLayout({ userType, children }) {
  const isLoggedInUser = getCookieInClient("user_type");

  return (
    <div className="">
      <main>
        {isLoggedInUser ? <Header /> : null}
        {children}
      </main>
    </div>
  );
}
