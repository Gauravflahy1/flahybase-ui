"use client";
import DashboardLayout from "@/components/shared/DashboardLayout";

export default function AdminDashboardLayout({ children }) {
  return <DashboardLayout userType={"admin"}> {children}</DashboardLayout>;
}
