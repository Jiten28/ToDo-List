// Deadlines are stored as "YYYY-MM-DD". new Date() would read that as UTC
// midnight, so build the date in local time instead.
export function parseDeadline(deadline) {
  const [year, month, day] = deadline.slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function filterByDateRange(tasks, range) {
  if (range === "all") return tasks;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weekLater = new Date(today);
  weekLater.setDate(today.getDate() + 7);

  return tasks.filter((t) => {
    if (!t.deadline) return false;
    const d = parseDeadline(t.deadline);

    switch (range) {
      case "today":
        return d.getTime() === today.getTime();
      case "week":
        return d >= today && d <= weekLater;
      case "overdue":
        return d < today;
      default:
        return true;
    }
  });
}
