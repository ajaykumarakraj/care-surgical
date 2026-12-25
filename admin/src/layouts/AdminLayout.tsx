import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Products",
  "/admin/enquiries": "Enquiries",
  "/admin/customers": "Customers",
  "/admin/reports": "Reports",
  "/admin/settings": "Settings"
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const title = titles[location.pathname] ?? "Admin";

  return (
    <div className="admin-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="admin-main">
        <Topbar title={title} onMenu={() => setSidebarOpen(true)} />
        <main className="admin-content"><Outlet /></main>
        <footer className="admin-footer">© {new Date().getFullYear()} CareSurgical · Admin Dashboard</footer>
      </div>
    </div>
  );
}
