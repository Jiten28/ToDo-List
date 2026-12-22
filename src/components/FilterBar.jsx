import { useMemo } from "react";
import { Search, Filter, SortAsc } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import { CATEGORIES } from "../constants";

const DATE_RANGES = [
  ["all", "All"],
  ["today", "Today"],
  ["week", "This week"],
  ["overdue", "Overdue"],
];

export default function FilterBar() {
  const { tasks, visibleTasks, filters, updateFilters, clearCompleted } =
    useTasks();

  // Built-in categories plus any custom ones in use
  const categories = useMemo(() => {
    const all = new Set([...CATEGORIES, ...tasks.map((t) => t.category)]);
    if (filters.category !== "all") all.add(filters.category);
    return [...all];
  }, [tasks, filters.category]);

  return (
    <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between w-full">
      {/* Search */}
      <div className="flex items-center gap-2 flex-1">
        <Search className="w-5 h-5 text-slate-700" />
        <input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks…"
          value={filters.search}
          onChange={(e) => updateFilters({ search: e.target.value })}
          className="h-10 w-full rounded-lg bg-white/70 px-3 outline-none"
        />
      </div>

      {/* Filters + Sort */}
      <div className="flex flex-wrap items-center gap-2 md:justify-end md:flex-[2]">
        <Filter className="w-5 h-5 text-slate-700 mr-1" />

        {/* Priority */}
        <select
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) => updateFilters({ priority: e.target.value })}
          className="h-10 rounded-lg bg-white/70 px-3 outline-none"
        >
          <option value="all">All priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Category */}
        <select
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) => updateFilters({ category: e.target.value })}
          className="h-10 rounded-lg bg-white/70 px-3 outline-none"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Date */}
        {DATE_RANGES.map(([r, label]) => (
          <button
            key={r}
            type="button"
            aria-pressed={filters.dateRange === r}
            onClick={() => updateFilters({ dateRange: r })}
            className={`px-3 h-9 rounded-full text-sm font-medium transition ${
              filters.dateRange === r
                ? "bg-orange-600 text-white"
                : "bg-white/70 hover:bg-white"
            }`}
          >
            {label}
          </button>
        ))}

        {/* Sort */}
        <div className="flex items-center gap-1">
          <SortAsc className="w-5 h-5 text-slate-700" />
          <select
            aria-label="Sort by"
            value={filters.sortBy}
            onChange={(e) => updateFilters({ sortBy: e.target.value })}
            className="h-10 rounded-lg bg-white/70 px-3 outline-none"
          >
            <option value="createdAt">Created time</option>
            <option value="deadline">Deadline</option>
            <option value="priority">Priority</option>
            <option value="category">Category</option>
          </select>
        </div>

        {/* Count + Clear */}
        <span className="text-sm text-slate-700">{visibleTasks.length} shown</span>
        <button
          type="button"
          onClick={clearCompleted}
          className="px-3 h-9 rounded-full text-sm font-semibold bg-red-600 text-white hover:bg-red-700"
        >
          Clear completed
        </button>
      </div>
    </section>
  );
}
