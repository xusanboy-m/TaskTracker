import { useCallback, useEffect, useRef, useState } from "react";
import {
  STORAGE_KEYS,
  STATUS_CYCLE,
  createSampleTasks,
  generateTaskId,
} from "../constants/tasks";

function loadInitialTasks() {
  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    const raw = localStorage.getItem(STORAGE_KEYS.TASKS);

    if (!initialized && raw === null) {
      const samples = createSampleTasks();
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(samples));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
      return samples;
    }

    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return createSampleTasks();
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const tasksRef = useRef(tasks);
  tasksRef.current = tasks;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [tasks]);

  const addTask = useCallback((taskInput) => {
    const newTask = {
      id: generateTaskId(),
      title: taskInput.title.trim(),
      description: taskInput.description.trim(),
      priority: taskInput.priority,
      category: taskInput.category,
      dueDate: taskInput.dueDate || "",
      status: taskInput.status || "todo",
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              title: updates.title.trim(),
              description: updates.description.trim(),
              priority: updates.priority,
              category: updates.category,
              dueDate: updates.dueDate || "",
              status: updates.status,
            }
          : task
      )
    );
  }, []);

  const changeTaskStatus = useCallback((id, status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }, []);

  const cycleTaskStatus = useCallback((id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: STATUS_CYCLE[task.status] || "todo" }
          : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    const current = tasksRef.current;
    const deletedIndex = current.findIndex((t) => t.id === id);
    if (deletedIndex === -1) {
      return { deletedItem: null, deletedIndex: -1 };
    }
    const deletedItem = current[deletedIndex];
    setTasks((prev) => prev.filter((t) => t.id !== id));
    return { deletedItem, deletedIndex };
  }, []);

  const restoreTask = useCallback((task, index) => {
    if (!task) return;
    setTasks((prev) => {
      if (prev.some((t) => t.id === task.id)) return prev;
      const next = [...prev];
      const insertAt = Math.min(Math.max(index, 0), next.length);
      next.splice(insertAt, 0, task);
      return next;
    });
  }, []);

  const restoreSampleTasks = useCallback(() => {
    setTasks(createSampleTasks());
  }, []);

  return {
    tasks,
    addTask,
    updateTask,
    changeTaskStatus,
    cycleTaskStatus,
    deleteTask,
    restoreTask,
    restoreSampleTasks,
  };
}
