import { Bell, LogOut, Menu, Search } from "lucide-react";
import { useAuth } from "../auth/AuthContext";

type Props = { onMenu: () => void; title: string };

export default function Topbar({ onMenu, title }: Props) {
  const { admin, logout } = useAuth();
  async function handleLogout() { try { await logout(); window.location.href = "/login"; } catch (error) { console.error(error); } }
  return (
    <header className="topbar">
      <button className="icon-button mobile-sidebar-toggle" onClick={onMenu} aria-label="Open menu"><Menu size={21} /></button>
      <div className="topbar-title"><span>Workspace</span><strong>{title}</strong></div>
      <div className="topbar-actions">
        <label className="global-search"><Search size={17} /><input placeholder="Search anything..." /></label>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <div className="admin-user"><span className="user-avatar">{admin?.name?.charAt(0)?.toUpperCase() || "A"}</span><span><strong>{admin?.name || "Admin"}</strong><small>{admin?.role || "Administrator"}</small></span><button className="icon-button" title="Logout" onClick={handleLogout}><LogOut size={17}/></button></div>
      </div>
    </header>
  );
}
