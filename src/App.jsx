import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { STORAGE_KEYS } from "./constants/tasks";
import { useTasks } from "./hooks/useTasks";
import { useTheme } from "./hooks/useTheme";
import { Header } from "./components/Header";
import { DashboardSummary } from "./components/DashboardSummary";
import { FilterControls } from "./components/FilterControls";
import { TaskCard } from "./components/TaskCard";
import { TaskBoard } from "./components/TaskBoard";
import { TaskModal } from "./components/TaskModal";
import { EmptyState } from "./components/EmptyState";
import { Toast } from "./components/Toast";

function getInitialView() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.VIEW);
    if (saved === "list" || saved === "grid" || saved === "board") {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return "list";
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    tasks,
    addTask,
    updateTask,
    changeTaskStatus,
    cycleTaskStatus,
    deleteTask,
    restoreTask,
    restoreSampleTasks,
  } = useTasks();

  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    category: "all",
    search: "",
  });

  const [viewMode, setViewMode] = useState(getInitialView);
  const [modalState, setModalState] = useState({
    isOpen: false,
    editingTask: null,
  });
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIEW, viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [viewMode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message, undoPayload = null) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    const id = Date.now();
    setToast({
      id,
      message,
      canUndo: Boolean(undoPayload),
      undoPayload,
    });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in_progress").length;
    const pending = tasks.filter((t) => t.status === "todo").length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, percent };
  }, [tasks]);

  const tabCounts = useMemo(
    () => ({
      all: stats.total,
      todo: stats.pending,
      in_progress: stats.inProgress,
      done: stats.completed,
    }),
    [stats]
  );

  const filteredTasks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (filters.status !== "all" && task.status !== filters.status) {
        return false;
      }
      if (filters.priority !== "all" && task.priority !== filters.priority) {
        return false;
      }
      if (filters.category !== "all" && task.category !== filters.category) {
        return false;
      }
      if (query && !task.title.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  const hasActiveFilters =
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.category !== "all" ||
    filters.search.trim() !== "";

  const handleResetFilters = useCallback(() => {
    setFilters({
      status: "all",
      priority: "all",
      category: "all",
      search: "",
    });
  }, []);

  const handleOpenCreate = useCallback(() => {
    setModalState({ isOpen: true, editingTask: null });
  }, []);

  const handleOpenEdit = useCallback((task) => {
    setModalState({ isOpen: true, editingTask: task });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState({ isOpen: false, editingTask: null });
  }, []);

  const handleSaveTask = useCallback(
    (formData, editingId) => {
      if (editingId) {
        updateTask(editingId, formData);
        showToast("Vazifa muvaffaqiyatli yangilandi");
      } else {
        addTask(formData);
        showToast("Yangi vazifa qo'shildi");
      }
      setModalState({ isOpen: false, editingTask: null });
    },
    [addTask, updateTask, showToast]
  );

  const handleDeleteTask = useCallback(
    (id) => {
      const { deletedItem, deletedIndex } = deleteTask(id);
      if (!deletedItem) return;
      showToast(`"${deletedItem.title}" o'chirildi`, {
        task: deletedItem,
        index: deletedIndex,
      });
    },
    [deleteTask, showToast]
  );

  const handleUndoDelete = useCallback(() => {
    if (!toast?.undoPayload) return;
    restoreTask(toast.undoPayload.task, toast.undoPayload.index);
    dismissToast();
  }, [toast, restoreTask, dismissToast]);

  const handleRestoreSamples = useCallback(() => {
    restoreSampleTasks();
    handleResetFilters();
    showToast("Namuna vazifalar yuklandi");
  }, [restoreSampleTasks, handleResetFilters, showToast]);

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCreate={handleOpenCreate}
      />

      <main className="main-container">
        <DashboardSummary stats={stats} />

        <FilterControls
          filters={filters}
          counts={tabCounts}
          viewMode={viewMode}
          hasActiveFilters={hasActiveFilters}
          onStatusChange={(status) =>
            setFilters((prev) => ({ ...prev, status }))
          }
          onSearchChange={(search) =>
            setFilters((prev) => ({ ...prev, search }))
          }
          onPriorityChange={(priority) =>
            setFilters((prev) => ({ ...prev, priority }))
          }
          onCategoryChange={(category) =>
            setFilters((prev) => ({ ...prev, category }))
          }
          onViewModeChange={setViewMode}
          onResetFilters={handleResetFilters}
        />

        <section className="tasks-section" aria-label="Vazifalar ro'yxati">
          {filteredTasks.length === 0 ? (
            <EmptyState
              hasAnyTasks={tasks.length > 0}
              onOpenCreate={handleOpenCreate}
              onResetFilters={handleResetFilters}
              onRestoreSamples={handleRestoreSamples}
            />
          ) : viewMode === "board" ? (
            <TaskBoard
              tasks={filteredTasks}
              onCycleStatus={cycleTaskStatus}
              onChangeStatus={changeTaskStatus}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteTask}
            />
          ) : (
            <div
              className={`task-list ${
                viewMode === "grid" ? "view-grid" : "view-list"
              }`}
            >
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onCycleStatus={cycleTaskStatus}
                  onChangeStatus={changeTaskStatus}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <TaskModal
        isOpen={modalState.isOpen}
        editingTask={modalState.editingTask}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
      />

      <Toast toast={toast} onUndo={handleUndoDelete} onDismiss={dismissToast} />
    </div>
  );
}
