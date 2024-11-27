"use client";

import Header from "@/components/shared/Header";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import UserHeader from "./UserHeader";

export default function DashboardLayout({ userType, children }) {
  const isLoggedInUserToken = getCookieInClient("auth_token");

  return (
    <div className="">
      <main>
        <UserHeader />
        {children}
      </main>
    </div>
  );
}
