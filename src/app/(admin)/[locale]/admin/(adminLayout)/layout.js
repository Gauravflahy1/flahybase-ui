"use client";
import DashboardLayout from "@/components/shared/DashboardLayout";
import FirebaseMessaging from "@/firebaseConfig";

export default function AdminDashboardLayout({ children }) {
  return <DashboardLayout userType={"admin"}>
    <FirebaseMessaging />
    {children}
  </DashboardLayout>;
}
