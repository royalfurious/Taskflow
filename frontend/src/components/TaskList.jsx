const statusLabels = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

const statusPillClasses = {
  todo: "bg-slate-400 text-white",
  "in-progress": "bg-amber-400 text-white",
  done: "bg-moss text-white",
};

import { useState } from "react";

// Minimal SVG icons
const EditIcon = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-2.828 0L5 11.828a2 2 0 010-2.828L9 13z" /></svg>
);
const DeleteIcon = () => (
  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
);
const StatusIcon = ({ status }) => {
  if (status === 'done') return <svg className="w-4 h-4 mr-1 text-moss" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>;
  if (status === 'in-progress') return <svg className="w-4 h-4 mr-1 text-amber-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></svg>;
  return <svg className="w-4 h-4 mr-1 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg>;
};
import { useToast } from "../contexts/ToastContext.jsx";

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange, onCreate, loading = false, deletingId = null }) => {
  const [loadingId, setLoadingId] = useState(null);
  const toast = useToast();
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card p-5 flex flex-col gap-3 animate-pulse">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="h-5 bg-slate-200 rounded w-3/5"></div>
                <div className="h-4 bg-slate-100 rounded w-4/5"></div>
              </div>
              <div className="h-8 w-24 bg-slate-200 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-300">
              <div className="h-4 bg-slate-100 rounded w-1/3"></div>
              <div className="flex items-center gap-3">
                <div className="h-6 w-12 bg-slate-200 rounded"></div>
                <div className="h-6 w-12 bg-slate-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="card p-8 flex flex-col items-center text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="84"
          height="84"
          viewBox="0 0 24 24"
          fill="none"
          className="mb-4"
        >
          <rect x="2" y="4" width="20" height="14" rx="2" stroke="#0f172a" strokeOpacity="0.08" strokeWidth="1.5" fill="#fff" />
          <path d="M8 9h8M8 13h5" stroke="#0f172a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="text-lg font-semibold mb-2">No tasks yet</h3>
        <p className="text-sm text-slate-500 mb-4">Create your first task to get started — organize work, set due dates, and track progress.</p>
        <div className="flex items-center gap-3">
          {typeof onCreate === "function" ? (
            <button
              onClick={() => onCreate()}
              className="px-4 py-2 rounded-full bg-ocean text-white hover:bg-sky-500 transition"
            >
              Create your first task
            </button>
          ) : (
            <button
              disabled
              className="px-4 py-2 rounded-full bg-slate-200 text-slate-400"
            >
              Create your first task
            </button>
          )}
        </div>
      </div>
    );
  }


  const handleStatusChange = async (taskId, newStatus) => {
    setLoadingId(taskId);
    try {
      await onStatusChange(taskId, newStatus);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 flex flex-col items-center w-full">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="card w-full max-w-md md:max-w-2xl p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 rounded-2xl shadow-md hover:shadow-xl hover:border-ocean/40 border border-slate-100 bg-white mx-auto transition-all duration-200"
          style={{ cursor: 'pointer' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <StatusIcon status={task.status} />
                <h3 className="text-base sm:text-lg font-semibold break-words max-w-[90vw]">{task.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 break-words max-w-[90vw] mt-1">
                {task.description || "No description"}
              </p>
            </div>
            <div className="flex flex-col items-end mt-2 sm:mt-0 w-full sm:w-auto">
              <select
                value={task.status}
                disabled={loadingId === task._id}
                onChange={e => handleStatusChange(task._id, e.target.value)}
                className={`text-xs sm:text-xs uppercase tracking-wider px-2 sm:px-3 py-1 rounded-full font-semibold shadow-sm border-none focus:ring-2 focus:ring-ocean disabled:opacity-60 disabled:cursor-not-allowed ${
                  statusPillClasses[task.status] || "bg-slate-400 text-white"
                } w-full sm:w-auto`}
                style={{ minWidth: 90, boxShadow: '0 1px 4px 0 rgba(0,0,0,0.03)' }}
              >
                <option value="todo">To do</option>
                <option value="in-progress">In progress</option>
                <option value="done">Done</option>
              </select>
              {loadingId === task._id && (
                <span className="text-xs text-slate-400 mt-1">Updating...</span>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-slate-500 mt-2 sm:mt-3 gap-2 sm:gap-0 w-full border-t border-slate-100 pt-2">
            <span>
              {task.dueDate
                ? `Due ${new Date(task.dueDate).toLocaleDateString()}`
                : "No due date"}
            </span>
            <div className="flex items-center gap-2 mt-1 sm:mt-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onEdit(task)}
                  disabled={loadingId === task._id || deletingId === task._id}
                  className="flex-1 sm:flex-none flex items-center justify-center text-ocean bg-ocean/5 hover:bg-ocean/10 rounded px-2 py-1 transition disabled:opacity-60 disabled:cursor-not-allowed text-xs sm:text-sm font-medium"
                  title="Edit"
                  style={{ minWidth: 0 }}
                >
                  <EditIcon /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(task._id)}
                  disabled={deletingId === task._id || loadingId === task._id}
                  className="flex-1 sm:flex-none flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 rounded px-2 py-1 transition disabled:opacity-60 disabled:cursor-not-allowed text-xs sm:text-sm font-medium"
                  title="Delete"
                  style={{ minWidth: 0 }}
                >
                  <DeleteIcon />{deletingId === task._id ? "Deleting..." : "Delete"}
                </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
