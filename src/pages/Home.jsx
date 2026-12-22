import { useRef, useState } from "react";
import TaskCard from "../components/TaskCard";
import FilterBar from "../components/FilterBar";
import { useTasks } from "../context/TaskContext";
import { CATEGORIES } from "../constants";

export default function Home() {
  const { tasks, visibleTasks, addTask, toggleComplete, deleteTask } =
    useTasks();
  const inputRef = useRef(null);

  const [priority, setPriority] = useState("low");
  const [category, setCategory] = useState("General");
  const [customCategory, setCustomCategory] = useState("");
  const [deadline, setDeadline] = useState("");

  const onAdd = () => {
    const finalCategory =
      category === "Custom" && customCategory.trim() !== ""
        ? customCategory.trim()
        : category;

    const added = addTask(
      inputRef.current.value,
      priority,
      finalCategory,
      deadline
    );
    if (!added) return;

    inputRef.current.value = "";
    setPriority("low");
    setCategory("General");
    setCustomCategory("");
    setDeadline("");
  };

  const onEnter = (e) => {
    if (e.key === "Enter") onAdd();
  };

  const remaining = tasks.filter((t) => !t.isComplete).length;

  return (
    <main className="bg-blue-400 place-self-center w-11/12 max-w-6xl flex flex-col p-6 md:p-8 min-h-[600px] rounded-lg shadow-lg mx-auto">
      {/* Header */}
      <header className="flex items-center gap-2 mb-4">
        <img src="/favicon.svg" alt="" width="32" height="32" />
        <h1 className="text-3xl font-semibold">To-do List</h1>
      </header>

      {/* Row 1: Add Task (full width) */}
      <section className="bg-blue-200 rounded-xl p-3 w-full">
        <input
          ref={inputRef}
          onKeyDown={onEnter}
          type="text"
          aria-label="Add a task"
          placeholder="Add a task"
          className="border-0 outline-none bg-white/70 rounded-md h-10 px-3 w-full mb-2"
        />
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="h-10 rounded-lg bg-white/70 px-3 outline-none"
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
            <option value="critical">Critical</option>
          </select>

          <select
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 rounded-lg bg-white/70 px-3 outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Custom">Custom</option>
          </select>

          {category === "Custom" && (
            <input
              type="text"
              aria-label="Custom category"
              placeholder="Enter category"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="h-10 rounded-lg bg-white/70 px-3 outline-none flex-1"
            />
          )}

          <input
            type="date"
            aria-label="Deadline"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="h-10 rounded-lg bg-white/70 px-3 outline-none"
          />

          <button
            type="button"
            onClick={onAdd}
            className="rounded-lg bg-orange-600 hover:bg-orange-700 px-4 h-10 text-white font-medium"
          >
            Add +
          </button>
        </div>
        <p className="text-sm text-slate-700 mt-2">
          {remaining} task{remaining !== 1 ? "s" : ""} remaining
        </p>
      </section>

      {/* Row 2: Unified Toolbar */}
      <section className="mt-4 bg-blue-200 rounded-xl p-3">
        <FilterBar />
      </section>

      {/* Row 3: Task list */}
      <section className="mt-4 flex-1">
        {visibleTasks.length === 0 ? (
          <p className="text-white/90 text-center mt-6">No tasks to show.</p>
        ) : (
          visibleTasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onToggle={toggleComplete}
              onDelete={deleteTask}
            />
          ))
        )}
      </section>
    </main>
  );
}
