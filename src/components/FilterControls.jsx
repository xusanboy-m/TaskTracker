import { Columns3, LayoutGrid, List, Search, X } from "lucide-react";
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS } from "../constants/tasks";

const STATUS_TABS = [
  { key: "all", label: "Barchasi" },
  { key: "todo", label: "Kutilmoqda" },
  { key: "in_progress", label: "Bajarilmoqda" },
  { key: "done", label: "Bajarildi" },
];

const VIEW_MODES = [
  { key: "list", label: "Ro'yxat", icon: List },
  { key: "grid", label: "Kartalar", icon: LayoutGrid },
  { key: "board", label: "Doska", icon: Columns3 },
];

export function FilterControls({
  filters,
  counts,
  viewMode,
  hasActiveFilters,
  onStatusChange,
  onSearchChange,
  onPriorityChange,
  onCategoryChange,
  onViewModeChange,
  onResetFilters,
}) {
  return (
    <section className="controls-section" aria-label="Filtrlash va qidiruv">
      <div className="controls-top">
        <div
          className="status-tabs"
          role="tablist"
          aria-label="Holat bo'yicha filtrlash"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = filters.status === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tab-btn ${isActive ? "active" : ""}`}
                onClick={() => onStatusChange(tab.key)}
              >
                <span>{tab.label}</span>
                <span className="tab-count">{counts[tab.key] ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div
          className="view-switcher"
          role="group"
          aria-label="Ko'rinish rejimi"
        >
          {VIEW_MODES.map((mode) => {
            const Icon = mode.icon;
            const isActive = viewMode === mode.key;
            return (
              <button
                key={mode.key}
                type="button"
                className={`view-btn ${isActive ? "active" : ""}`}
                onClick={() => onViewModeChange(mode.key)}
                title={`${mode.label} ko'rinishi`}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="controls-bottom">
        <div className="search-field">
          <Search className="search-icon" size={16} aria-hidden="true" />
          <input
            type="text"
            className="input search-input"
            placeholder="Sarlavha bo'yicha qidirish..."
            autoComplete="off"
            aria-label="Sarlavha bo'yicha qidirish"
            value={filters.search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {filters.search && (
            <button
              type="button"
              className="search-clear"
              aria-label="Qidiruvni tozalash"
              onClick={() => onSearchChange("")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="dropdown-filters">
          <div className="select-wrap">
            <label htmlFor="priorityFilter" className="sr-only">
              Muhimlik darajasi
            </label>
            <select
              id="priorityFilter"
              className="select-input"
              value={filters.priority}
              onChange={(e) => onPriorityChange(e.target.value)}
            >
              <option value="all">Muhimlik: Barchasi</option>
              {[...PRIORITY_OPTIONS].reverse().map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="select-wrap">
            <label htmlFor="categoryFilter" className="sr-only">
              Bo&apos;lim
            </label>
            <select
              id="categoryFilter"
              className="select-input"
              value={filters.category}
              onChange={(e) => onCategoryChange(e.target.value)}
            >
              <option value="all">Bo&apos;lim: Barchasi</option>
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onResetFilters}
            >
              Filtrlarni tozalash
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
