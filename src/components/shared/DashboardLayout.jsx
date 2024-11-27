"use client";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function DashboardLayout({ userType, children }) {
  const adminT = useTranslations("AdminSidebarOptions");

  const menuOptions = {
    admin: [
      {
        title: `${adminT("dashboardTitle")}`,
        path: `/admin/dashboard`,
        imagePath: "/images/dashboard-icon.svg",
      },
      {
        title: `${adminT("reportsTitle")}`,
        path: `/admin/reports`,
        imagePath: "/images/report-icon.svg",
      },
      {
        title: `${adminT("patientsTitle")}`,
        path: `/admin/patients`,
        imagePath: "/images/patient-icon.svg",
      },
      {
        title: `${adminT("partnersTitle")}`,
        path: `/admin/partners`,
        imagePath: "/images/partner-icon.svg",
      },
      // { title: "Admin", path: "/admin/admin" },
    ],
    user: [
      {
        title: `${adminT("dashboardTitle")}`,
        path: `/dashboard`,
        imagePath: "/images/dashboard-icon.svg",
      },
      {
        title: `${adminT("reportsTitle")}`,
        path: `/reports`,
        imagePath: "/images/dashboard-icon.svg",
      },
      {
        title: `${adminT("patientsTitle")}`,
        path: `/patients`,
        imagePath: "/images/dashboard-icon.svg",
      },
    ],
    organization: [
      {
        title: `${adminT("dashboardTitle")}`,
        path: "/organization/dashboard",
        imagePath: "/images/dashboard-icon.svg",
      },
      {
        title: `${adminT("patientsTitle")}`,
        path: "/organization/patients",
        imagePath: "/images/dashboard-icon.svg",
      },
      {
        title: `${adminT("specimenReportTitle")}`,
        path: "/organization/specimen-reports",
        imagePath: "/images/dashboard-icon.svg",
      },
    ],
  };

  // Get menu options based on user type
  const options = menuOptions[userType] || [];
  const [className, setClassName] = useState("sidebarClose");

  return (
    <div className="lg:flex">
      <Sidebar
        className={className}
        setClassName={setClassName}
        menuOptions={options}
      />
      <main
        className={`${
          className == "sidebarOpen" ? "" : "sidebarMainClosed"
        } flex-1`}
      >
        <Header />
        {children}
      </main>
    </div>
  );
}
