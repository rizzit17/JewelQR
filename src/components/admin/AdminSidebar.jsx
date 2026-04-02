import { Gem, LayoutDashboard, LogOut, PackageSearch, Settings2, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/rates", label: "Rate Management", icon: Settings2 },
  { to: "/admin/dashboard#inventory", label: "Inventory", icon: PackageSearch },
];

export default function AdminSidebar({ open, setOpen, onSignOut }) {
  return (
    <>
      <div className={`fixed inset-0 z-30 bg-black/60 transition md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-border bg-surface/95 p-5 backdrop-blur transition-transform md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
              <Gem size={20} />
            </div>
            <div>
              <p className="font-display text-2xl text-accent">JewelQR</p>
              <p className="text-xs text-muted">Admin Console</p>
            </div>
          </Link>
          <button type="button" aria-label="Close sidebar" onClick={() => setOpen(false)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl border border-border md:hidden">
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={label} to={to} className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${isActive ? "bg-gold-gradient font-semibold text-primary" : "border border-transparent text-muted hover:border-border hover:bg-card/60 hover:text-text"}`} onClick={() => setOpen(false)}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button type="button" onClick={onSignOut} className="mt-auto luxury-button gap-2">
          <LogOut size={16} />
          Sign Out
        </button>
      </aside>
    </>
  );
}
