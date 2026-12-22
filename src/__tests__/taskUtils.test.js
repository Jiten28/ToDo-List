import { getVisibleTasks } from "../utils/taskUtils";

const all = {
  search: "",
  priority: "all",
  category: "all",
  dateRange: "all",
  sortBy: "createdAt",
};

const task = (id, extra) => ({
  id,
  text: `Task ${id}`,
  priority: "low",
  category: "General",
  deadline: null,
  createdAt: `2026-01-0${id}T10:00:00.000Z`,
  isComplete: false,
  ...extra,
});

const ids = (tasks, filters) =>
  getVisibleTasks(tasks, { ...all, ...filters }).map((t) => t.id);

describe("date filters", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 15, 14, 30));
  });
  afterEach(() => vi.useRealTimers());

  const tasks = [
    task(1, { deadline: "2026-01-14" }),
    task(2, { deadline: "2026-01-15" }),
    task(3, { deadline: "2026-01-22" }),
    task(4, { deadline: "2026-01-23" }),
    task(5),
  ];

  test("a task due today is not overdue", () => {
    expect(ids(tasks, { dateRange: "overdue" })).toEqual([1]);
    expect(ids(tasks, { dateRange: "today" })).toEqual([2]);
  });

  test("this week includes today", () => {
    expect(ids(tasks, { dateRange: "week" })).toEqual([3, 2]);
  });
});

test("sorts without changing the original list", () => {
  const tasks = [task(1), task(2, { priority: "critical" }), task(3)];
  expect(ids(tasks)).toEqual([3, 2, 1]);
  expect(ids(tasks, { sortBy: "priority" })[0]).toBe(2);
  expect(tasks.map((t) => t.id)).toEqual([1, 2, 3]);
});

test("puts tasks without a deadline last", () => {
  const tasks = [
    task(1),
    task(2, { deadline: "2026-02-01" }),
    task(3, { deadline: "2026-01-01" }),
  ];
  expect(ids(tasks, { sortBy: "deadline" })).toEqual([3, 2, 1]);
});

test("filters by search and category", () => {
  const tasks = [
    task(1, { text: "Buy milk", category: "Home" }),
    task(2, { text: "Buy pens" }),
  ];
  expect(ids(tasks, { search: "BUY", category: "Home" })).toEqual([1]);
});
