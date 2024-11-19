import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({ userType, children }) {
  const menuOptions = {
    admin: [
      { title: "Dashboard", path: "/admin/dashboard" },
      { title: "Reports", path: "/admin/reports" },
      { title: "Patients", path: "/admin/patients" },
      { title: "Commercial Partners", path: "/admin/partners" },
      // { title: "Admin", path: "/admin/admin" },
    ],
    user: [
      { title: "Dashboard", path: "/dashboard" },
      { title: "Reports", path: "/reports" },
      { title: "Patients", path: "/patients" },
    ],
    organization: [
      { title: "Dashboard", path: "/organization/dashboard" },
      { title: "Patients", path: "/organization/patients" },
      { title: "Specimen Reports", path: "/organization/specimen-reports" },
    ],
  };

  // Get menu options based on user type
  const options = menuOptions[userType] || [];

  return (
    <div className='flex'>
      <Sidebar menuOptions={options} />
      <main className='flex-1 p-6'>
        <Header />
        {children}
      </main>
    </div>
  );
}
