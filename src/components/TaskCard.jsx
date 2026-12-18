import { Calendar, Check, Clock, Pencil, Trash2 } from "lucide-react";
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  STATUS_LABELS,
  STATUS_OPTIONS,
} from "../constants/tasks";
import { formatDueDate } from "../utils/date";

export function TaskCard({
  task,
  onCycleStatus,
  onChangeStatus,
  onEdit,
  onDelete,
}) {
  const isDone = task.status === "done";
  const dueInfo = formatDueDate(task.dueDate, task.status);
  const statusLabel = STATUS_LABELS[task.status] || "Kutilmoqda";
  const priorityLabel = PRIORITY_LABELS[task.priority] || "O'rta";
  const categoryLabel = CATEGORY_LABELS[task.category] || "Ish";

  return (
    <article className={`task-card ${isDone ? "is-done" : ""}`}>
      <div className="task-top-row">
        <div className="task-main-head">
          <button
            type="button"
            className="status-toggle-btn"
            data-status={task.status}
            onClick={() => onCycleStatus(task.id)}
            title={`Holatni almashtirish (${statusLabel})`}
            aria-label={`Holatni almashtirish: ${task.title}`}
          >
            {task.status === "done" && <Check size={13} strokeWidth={2.7} />}
            {task.status === "in_progress" && (
              <Clock size={12} strokeWidth={2.5} />
            )}
          </button>

          <div className="task-title-group">
            <h3 className="task-title">{task.title}</h3>
            {task.description && (
              <p className="task-desc">{task.description}</p>
            )}
          </div>
        </div>

        <div className="task-actions">
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => onEdit(task)}
            title="Tahrirlash"
            aria-label={`Tahrirlash: ${task.title}`}
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-action-btn delete-btn"
            onClick={() => onDelete(task.id)}
            title="O'chirish"
            aria-label={`O'chirish: ${task.title}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="task-footer-row">
        <div className="task-badges">
          <span className={`badge badge-priority-${task.priority}`}>
            <span className="badge-dot" aria-hidden="true" />
            {priorityLabel}
          </span>

          <span className={`badge badge-category-${task.category}`}>
            {categoryLabel}
          </span>

          {dueInfo && (
            <span
              className={`due-badge ${
                dueInfo.state === "overdue"
                  ? "is-overdue"
                  : dueInfo.state === "today"
                  ? "is-today"
                  : ""
              }`}
            >
              <Calendar size={12} aria-hidden="true" />
              <span>{dueInfo.text}</span>
            </span>
          )}
        </div>

        <select
          className="status-select"
          data-status={task.status}
          value={task.status}
          onChange={(e) => onChangeStatus(task.id, e.target.value)}
          aria-label={`Vazifa holati: ${task.title}`}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
