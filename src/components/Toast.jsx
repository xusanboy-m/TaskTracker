import { X } from "lucide-react";

export function Toast({ toast, onUndo, onDismiss }) {
  if (!toast) return null;

  return (
    <div className="toast-container" aria-live="polite">
      <div key={toast.id} className="toast" role="status">
        <span className="toast-message">{toast.message}</span>
        <div className="toast-actions">
          {toast.canUndo && (
            <button
              type="button"
              className="toast-undo-btn"
              onClick={onUndo}
            >
              Bekor qilish
            </button>
          )}
          <button
            type="button"
            className="toast-close-btn"
            onClick={onDismiss}
            aria-label="Yopish"
          >
            <X size={14} />
          </button>
        </div>
        <div className="toast-progress" />
      </div>
    </div>
  );
}
