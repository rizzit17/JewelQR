import { LogOut, Menu, QrCode } from "lucide-react";

export default function Navbar({ title, subtitle, onMenuClick, onSignOut }) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/85 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={onMenuClick}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl border border-border bg-card/70 md:hidden"
          >
            <Menu size={18} />
          </button>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
              <QrCode size={20} />
            </div>
            <div>
              <p className="font-display text-xl text-accent">JewelQR</p>
              <p className="text-xs text-muted">{subtitle || title}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="font-medium text-text">{title}</p>
            <p className="text-xs text-muted">Luxury inventory intelligence</p>
          </div>
          {onSignOut ? (
            <button type="button" onClick={onSignOut} className="luxury-button gap-2 px-4">
              <LogOut size={16} />
              Sign Out
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
}
