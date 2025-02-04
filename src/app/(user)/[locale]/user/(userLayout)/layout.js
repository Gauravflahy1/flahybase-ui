"use client";
import FirebaseMessaging from "@/firebaseConfig";
import UserHeader from "./UserHeader";

export default function DashboardLayout({ userType, children }) {
  return (
    <div className="bg-[#EDEEF1]">
      <main>
        <FirebaseMessaging />
        <UserHeader />
        {children}
      </main>
    </div>
  );
}
