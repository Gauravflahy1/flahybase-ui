import Header from "./../shared/Header";

export default function UserDashboardLayout({ children }) {
  return (
    <div className="flex">
      <main className="flex-1">{children}</main>
    </div>
  );
}
