import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  CATEGORY_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
} from "../constants/tasks";

const EMPTY_FORM = {
  title: "",
  description: "",
  priority: "medium",
  category: "work",
  dueDate: "",
  status: "todo",
};

export function TaskModal({ isOpen, editingTask, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [titleError, setTitleError] = useState(false);
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        priority: editingTask.priority || "medium",
        category: editingTask.category || "work",
        dueDate: editingTask.dueDate || "",
        status: editingTask.status || "todo",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setTitleError(false);

    const timer = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);
    return () => clearTimeout(timer);
  }, [isOpen, editingTask]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setTitleError(true);
      titleInputRef.current?.focus();
      return;
    }
    onSave(form, editingTask?.id || null);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={handleBackdropClick}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <h2 id="modalTitle" className="modal-title">
            {editingTask ? "Vazifani tahrirlash" : "Yangi vazifa qo'shish"}
          </h2>
          <button
            type="button"
            className="btn btn-icon btn-ghost"
            onClick={onClose}
            aria-label="Modalni yopish"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="taskTitleInput" className="form-label">
              Sarlavha <span className="required-mark">*</span>
            </label>
            <input
              ref={titleInputRef}
              type="text"
              id="taskTitleInput"
              className={`input ${titleError ? "has-error" : ""}`}
              placeholder="Masalan: Haftalik hisobotni tayyorlash"
              maxLength={120}
              value={form.title}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, title: e.target.value }));
                if (titleError && e.target.value.trim()) {
                  setTitleError(false);
                }
              }}
              required
            />
            {titleError && (
              <p className="form-error">
                Iltimos, vazifa sarlavhasini kiriting.
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="taskDescInput" className="form-label">
              Tavsif
            </label>
            <textarea
              id="taskDescInput"
              className="input textarea"
              rows={3}
              placeholder="Vazifa tafsilotlari yoki qo'shimcha eslatmalar..."
              maxLength={500}
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="taskPriorityInput" className="form-label">
                Muhimlik darajasi
              </label>
              <select
                id="taskPriorityInput"
                className="select-input full-width"
                value={form.priority}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, priority: e.target.value }))
                }
              >
                {PRIORITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="taskCategoryInput" className="form-label">
                Bo&apos;lim
              </label>
              <select
                id="taskCategoryInput"
                className="select-input full-width"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="taskDueDateInput" className="form-label">
                Muddat
              </label>
              <input
                type="date"
                id="taskDueDateInput"
                className="input"
                value={form.dueDate}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, dueDate: e.target.value }))
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="taskStatusInput" className="form-label">
                Holat
              </label>
              <select
                id="taskStatusInput"
                className="select-input full-width"
                value={form.status}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, status: e.target.value }))
                }
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
            >
              Bekor qilish
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? "O'zgarishlarni saqlash" : "Saqlash"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
