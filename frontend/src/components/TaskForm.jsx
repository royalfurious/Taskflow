import { useEffect, useState, useRef } from "react";
import Spinner from "./Spinner.jsx";

const emptyForm = {
  title: "",
  description: "",
  status: "todo",
  dueDate: "",
};

const TaskForm = ({ onSave, editingTask, onCancel, autoFocus, onAutoFocusComplete, saving }) => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || "",
        status: editingTask.status || "todo",
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTask]);

  useEffect(() => {
    if (autoFocus && !editingTask) {
      // focus the title input when requested
      setTimeout(() => {
        titleRef.current?.focus();
        onAutoFocusComplete?.();
      }, 120);
    }
  }, [autoFocus, editingTask, onAutoFocusComplete]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.title.trim().length < 2) {
      setError("Title must be at least 2 characters.");
      return;
    }

    await onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null,
    });

    if (!editingTask) {
      setForm(emptyForm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-4">
      <div>
        <label className="text-sm text-slate-500">Title</label>
        <input
          ref={titleRef}
          name="title"
          value={form.title}
          onChange={handleChange}
          className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2"
          placeholder="Ship the onboarding flow"
        />
      </div>
      <div>
        <label className="text-sm text-slate-500">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="3"
          className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2"
          placeholder="What does success look like?"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-slate-500">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2"
          >
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div>
          <label className="text-sm text-slate-500">Due date</label>
          <input
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2"
          />
        </div>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-full bg-ocean text-white hover:bg-sky-500 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {saving && <Spinner size="sm" />}
          {saving ? (editingTask ? "Updating..." : "Creating...") : editingTask ? "Update task" : "Create task"}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="px-4 py-2 rounded-full border border-slate-300 text-slate-600 hover:border-slate-400 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Cancel edit
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
