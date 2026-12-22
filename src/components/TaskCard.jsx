import { memo } from "react";
import PriorityBadge from "./PriorityBadge";
import { parseDeadline } from "../utils/dateUtils";

function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-start justify-between my-3 gap-3 bg-blue-100 rounded-lg p-3 shadow">
      <div className="flex-1 min-w-0">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={task.isComplete}
            onChange={() => onToggle(task.id)}
            className="w-5 h-5 shrink-0"
          />
          <span
            className={`ml-2 font-medium min-w-0 break-words ${
              task.isComplete ? "line-through decoration-slate-600" : ""
            }`}
          >
            {task.text}
          </span>
          <PriorityBadge level={task.priority} />
        </label>

        {/* Meta info */}
        <div className="ml-7 mt-1 text-xs text-slate-700 space-y-1">
          <p>📅 Created at: {new Date(task.createdAt).toLocaleString()}</p>
          <p>
            ⏳ Deadline:{" "}
            {task.deadline
              ? parseDeadline(task.deadline).toLocaleDateString()
              : "Not applicable"}
          </p>
          <p>📂 Category: {task.category}</p>
        </div>
      </div>

      <button
        type="button"
        aria-label={`Delete ${task.text}`}
        onClick={() => onDelete(task.id)}
        className="text-red-600 hover:text-red-800 font-bold px-2"
      >
        ✖
      </button>
    </div>
  );
}

export default memo(TaskCard);
