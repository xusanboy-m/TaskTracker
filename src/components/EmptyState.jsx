import { ClipboardCheck } from "lucide-react";

export function EmptyState({
  hasAnyTasks,
  onOpenCreate,
  onResetFilters,
  onRestoreSamples,
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">
        <ClipboardCheck size={28} strokeWidth={1.7} />
      </div>
      <h2 className="empty-title">
        {hasAnyTasks ? "Mos vazifalar topilmadi" : "Hozircha vazifalar yo'q"}
      </h2>
      <p className="empty-desc">
        {hasAnyTasks
          ? "Qidiruv so'rovi yoki tanlangan filtrlarga mos keladigan vazifa topilmadi."
          : "Ish, o'qish yoki shaxsiy rejalaringizni tartibga solish uchun birinchi vazifani qo'shing."}
      </p>
      <div className="empty-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenCreate}
        >
          Yangi vazifa qo&apos;shish
        </button>

        {hasAnyTasks ? (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onResetFilters}
          >
            Barcha filtrlarni tozalash
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onRestoreSamples}
          >
            Namuna vazifalarni yuklash
          </button>
        )}
      </div>
    </div>
  );
}
