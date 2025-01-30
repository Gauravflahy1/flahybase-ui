"use client";
import UserHeader from "./UserHeader";

export default function DashboardLayout({ userType, children }) {
  return (
    <div className="bg-[#EDEEF1]">
      <main>
        <UserHeader />
        {children}
      </main>
    </div>
  );
}
