"use client";
import DashboardLayout from "@/components/shared/DashboardLayout";

export default function OrganizationDashboardLayout({ children }) {
  return (
    <DashboardLayout userType={"organization"}> {children}</DashboardLayout>
  );
}
