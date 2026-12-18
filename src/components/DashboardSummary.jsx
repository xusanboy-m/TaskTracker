import { AlertCircle, Check, Clock, ListTodo } from "lucide-react";

export function DashboardSummary({ stats }) {
  const { total, completed, inProgress, pending, percent } = stats;

  return (
    <section className="dashboard-section" aria-label="Umumiy statistika">
      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Jami vazifalar</span>
            <span className="stat-icon stat-icon-total" aria-hidden="true">
              <ListTodo size={16} />
            </span>
          </div>
          <div className="stat-value">{total}</div>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Bajarilgan</span>
            <span className="stat-icon stat-icon-done" aria-hidden="true">
              <Check size={16} />
            </span>
          </div>
          <div className="stat-value">{completed}</div>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Jarayonda</span>
            <span className="stat-icon stat-icon-progress" aria-hidden="true">
              <Clock size={16} />
            </span>
          </div>
          <div className="stat-value">{inProgress}</div>
        </article>

        <article className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Kutilmoqda</span>
            <span className="stat-icon stat-icon-pending" aria-hidden="true">
              <AlertCircle size={16} />
            </span>
          </div>
          <div className="stat-value">{pending}</div>
        </article>
      </div>

      <div className="progress-card">
        <div className="progress-meta">
          <div className="progress-title-wrap">
            <span className="progress-title">Umumiy bajarilish darajasi</span>
            <span className="progress-fraction">
              {completed} / {total} vazifa bajarildi
            </span>
          </div>
          <span className="progress-percent">{percent}%</span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  );
}
