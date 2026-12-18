import { CheckSquare, Moon, Plus, Sun } from "lucide-react";

export function Header({ theme, onToggleTheme, onOpenCreate }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            <CheckSquare size={20} strokeWidth={2.2} />
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Vazifalar boshqaruvi</h1>
            <p className="brand-subtitle">
              Kundalik ish, o&apos;qish va shaxsiy rejalaringiz
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-icon btn-ghost"
            onClick={onToggleTheme}
            aria-label="Mavzuni o'zgartirish"
            title={theme === "dark" ? "Yorug' rejim" : "Tungi rejim"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpenCreate}
          >
            <Plus size={16} strokeWidth={2.3} aria-hidden="true" />
            <span>Vazifa qo&apos;shish</span>
          </button>
        </div>
      </div>
    </header>
  );
}
