import { PRIORITIES } from "../constants";
import { filterByDateRange } from "./dateUtils";

const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

const sorters = {
  createdAt: byNewest,
  deadline: (a, b) => {
    if (!a.deadline && !b.deadline) return 0;
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return a.deadline.localeCompare(b.deadline);
  },
  priority: (a, b) =>
    PRIORITIES.indexOf(b.priority) - PRIORITIES.indexOf(a.priority),
  category: (a, b) => a.category.localeCompare(b.category),
};

export function getVisibleTasks(tasks, filters) {
  const search = filters.search.trim().toLowerCase();

  return filterByDateRange(tasks, filters.dateRange)
    .filter(
      (t) =>
        (filters.priority === "all" || t.priority === filters.priority) &&
        (filters.category === "all" || t.category === filters.category) &&
        (!search || t.text.toLowerCase().includes(search))
    )
    .sort(sorters[filters.sortBy] || byNewest);
}
