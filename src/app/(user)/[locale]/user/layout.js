"use client";

import Header from "@/components/shared/Header";

export default function DashboardLayout({ userType, children }) {
  return (
    <div className="">
      <main>
        <Header />
        {children}
      </main>
    </div>
  );
}
