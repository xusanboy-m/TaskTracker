import { STATUS_OPTIONS } from "../constants/tasks";
import { TaskCard } from "./TaskCard";

export function TaskBoard({
  tasks,
  onCycleStatus,
  onChangeStatus,
  onEdit,
  onDelete,
}) {
  return (
    <div className="board-grid" role="region" aria-label="Doska ko'rinishi">
      {STATUS_OPTIONS.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.value);
        return (
          <div key={column.value} className="board-column">
            <div className="board-column-header">
              <div className="board-column-title-wrap">
                <span
                  className={`board-dot board-dot-${column.value}`}
                  aria-hidden="true"
                />
                <h2 className="board-column-title">{column.label}</h2>
              </div>
              <span className="board-column-count">{columnTasks.length}</span>
            </div>

            <div className="board-column-body">
              {columnTasks.length === 0 ? (
                <div className="board-empty">Ushbu ustunda vazifa yo&apos;q</div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onCycleStatus={onCycleStatus}
                    onChangeStatus={onChangeStatus}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
