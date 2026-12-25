import { NavLink } from "react-router-dom";
import { Activity, BarChart3, Boxes, ClipboardList, LayoutDashboard, Settings, Users, X } from "lucide-react";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Boxes },
  { to: "/admin/enquiries", label: "Enquiries", icon: ClipboardList },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings }
];

type Props = { open: boolean; onClose: () => void };

export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <span className="admin-logo">C<span>+</span></span>
          <span><strong>CareSurgical</strong><small>ADMIN PANEL</small></span>
          <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar"><X size={19} /></button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-help">
          <div className="help-icon"><Activity size={18} /></div>
          <strong>Need assistance?</strong>
          <p>Manage your supplies and customer enquiries from one place.</p>
          <span>CareSurgical Admin v1.0</span>
        </div>
      </aside>
    </>
  );
}
