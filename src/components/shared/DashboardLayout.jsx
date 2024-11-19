'use client'
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useTranslations } from "next-intl";

export default function DashboardLayout({ userType, children }) {
  const adminT = useTranslations('AdminSidebarOptions')

  const menuOptions = {
    admin: [
      { title: `${adminT('dashboardTitle')}`, path: `/admin/dashboard` },
      { title: `${adminT('reportsTitle')}`, path: `/admin/reports` },
      { title: `${adminT('patientsTitle')}`, path: `/admin/patients` },
      { title: `${adminT('partnersTitle')}`, path: `/admin/partners` },
      // { title: "Admin", path: "/admin/admin" },
    ],
    user: [
      { title: `${adminT('dashboardTitle')}`, path: `/dashboard` },
      { title: `${adminT('reportsTitle')}`, path: `/reports` },
      { title: `${adminT('patientsTitle')}`, path: `/patients` },
    ],
    organization: [
      { title: `${adminT('dashboardTitle')}`, path: "/organization/dashboard" },
      { title: `${adminT('patientsTitle')}`, path: "/organization/patients" },
      { title: `${adminT('specimenReportTitle')}`, path: "/organization/specimen-reports" },
    ],
  };

  // Get menu options based on user type
  const options = menuOptions[userType] || [];

  return (
    <div className='flex'>
      <Sidebar menuOptions={options} />
      <main className='flex-1 bg-white'>
        <Header />
        {children}
      </main>
    </div>
  );
}
