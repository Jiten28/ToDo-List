import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getVisibleTasks } from "../utils/taskUtils";

const STORAGE_KEY = "todoApp";

const TaskContext = createContext();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks);
  const [filters, setFilters] = useState({
    search: "",
    priority: "all",
    category: "all",
    dateRange: "all",
    sortBy: "createdAt",
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("Could not save tasks", err);
    }
  }, [tasks]);

  const addTask = useCallback((text, priority, category, deadline) => {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        priority,
        category,
        deadline: deadline || null,
        createdAt: new Date().toISOString(),
        isComplete: false,
      },
    ]);
    return true;
  }, []);

  const toggleComplete = useCallback(
    (id) =>
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isComplete: !t.isComplete } : t))
      ),
    []
  );

  const deleteTask = useCallback(
    (id) => setTasks((prev) => prev.filter((t) => t.id !== id)),
    []
  );

  const clearCompleted = useCallback(
    () => setTasks((prev) => prev.filter((t) => !t.isComplete)),
    []
  );

  const updateFilters = useCallback(
    (updates) => setFilters((prev) => ({ ...prev, ...updates })),
    []
  );

  const visibleTasks = useMemo(
    () => getVisibleTasks(tasks, filters),
    [tasks, filters]
  );

  const value = useMemo(
    () => ({
      tasks,
      visibleTasks,
      filters,
      addTask,
      toggleComplete,
      deleteTask,
      clearCompleted,
      updateFilters,
    }),
    [
      tasks,
      visibleTasks,
      filters,
      addTask,
      toggleComplete,
      deleteTask,
      clearCompleted,
      updateFilters,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTasks = () => useContext(TaskContext);
