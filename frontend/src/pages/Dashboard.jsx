import { useEffect, useMemo, useState } from "react";
import TopNav from "../components/TopNav.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import Spinner from "../components/Spinner.jsx";
import ProfileModal from "../components/ProfileModal.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useToast } from "../contexts/ToastContext.jsx";
import {
  createTask,
  deleteTask,
  getTasks,
  updateProfile,
  updateTask,
} from "../lib/api.js";

const Dashboard = () => {
  const { user, refreshProfile } = useAuth();
  const toast = useToast();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [taskError, setTaskError] = useState("");
  const [focusTaskForm, setFocusTaskForm] = useState(false);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    let ignore = false;

    const loadTasks = async () => {
      setLoadingTasks(true);
      try {
        const response = await getTasks({
          q: query || undefined,
          status: status || undefined,
        });
        if (!ignore) {
          setTasks(response.data);
          setTaskError("");
        }
      } catch (error) {
        if (!ignore) {
          setTaskError("Unable to load tasks right now.");
        }
      } finally {
        if (!ignore) setLoadingTasks(false);
      }
    };

    loadTasks();
    return () => {
      ignore = true;
    };
  }, [query, status]);

  const handleSaveTask = async (payload) => {
    setSaving(true);
    try {
      if (editingTask) {
        const response = await updateTask(editingTask._id, payload);
        setTasks((prev) =>
          prev.map((task) => (task._id === response.data._id ? response.data : task))
        );
        setEditingTask(null);
        toast?.success("Task updated");
        return;
      }

      const response = await createTask(payload);
      setTasks((prev) => [response.data, ...prev]);
      toast?.success("Task created");
    } catch (err) {
      toast?.error?.(err.response?.data?.message || "Failed to save task");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setDeletingId(taskId);
    try {
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
      toast?.success("Task deleted");
    } catch (err) {
      toast?.error?.(err.response?.data?.message || "Failed to delete task");
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await updateTask(taskId, { status: newStatus });
      setTasks((prev) =>
        prev.map((task) => (task._id === taskId ? response.data : task))
      );
      toast?.success("Status updated");
    } catch (err) {
      toast?.error?.(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleProfileSave = async (profileData) => {
    setSavingProfile(true);
    try {
      await updateProfile(profileData);
      await refreshProfile();
      toast?.success("Profile updated successfully!");
      return true;
    } catch (error) {
      toast?.error?.(error.response?.data?.message || "Failed to update profile");
      return false;
    } finally {
      setSavingProfile(false);
    }
  };

  const handleProfileOpen = () => {
    setIsProfileModalOpen(true);
  };

  const taskCount = useMemo(() => tasks.length, [tasks]);
  const completedCount = useMemo(() => tasks.filter(t => t.status === "done").length, [tasks]);
  const pendingCount = useMemo(() => tasks.filter(t => t.status === "todo" || t.status === "in-progress").length, [tasks]);

  return (
    <div className="min-h-screen bg-grid">
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <TopNav onProfileClick={handleProfileOpen} />
        <ProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          user={user}
          onSave={handleProfileSave}
          saving={savingProfile}
        />
        {/* Dashboard overview section */}
        <div className="mt-6 mb-8 sm:mt-12 sm:mb-14">
          <h1 className="text-2xl md:text-3xl font-bold text-ink mb-4">
            Welcome back, {user?.name || "User"} <span aria-label="wave" role="img">👋</span>
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="card p-6 flex flex-col items-center text-center shadow-glow">
              <span className="text-3xl font-bold text-ink mb-2">{taskCount}</span>
              <span className="text-base font-medium text-slate-600">Total Tasks</span>
            </div>
            <div className="card p-6 flex flex-col items-center text-center shadow-glow">
              <span className="text-3xl font-bold text-moss mb-2">{completedCount}</span>
              <span className="text-base font-medium text-slate-600">Completed</span>
            </div>
            <div className="card p-6 flex flex-col items-center text-center shadow-glow">
              <span className="text-3xl font-bold text-ocean mb-2">{pendingCount}</span>
              <span className="text-base font-medium text-slate-600">Pending</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 sm:gap-8 lg:gap-12">
          <section className="space-y-4 sm:space-y-8">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-xl font-semibold">Tasks</h2>
                  <p className="text-sm text-slate-500">{taskCount} total</p>
                </div>
                <div className="flex gap-3">
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search tasks"
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm"
                  />
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm"
                  >
                    <option value="">All</option>
                    <option value="todo">To do</option>
                    <option value="in-progress">In progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
              {taskError && <p className="text-sm text-red-500 mb-3">{taskError}</p>}
              <TaskList
                tasks={tasks}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
                onCreate={() => {
                  setEditingTask(null);
                  setFocusTaskForm(true);
                  const el = document.getElementById("task-form");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                loading={loadingTasks}
                deletingId={deletingId}
              />
            </div>
          </section>
          <section className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-semibold">{editingTask ? "Edit task" : "New task"}</h2>
              <p className="text-sm text-slate-500">
                Keep your work aligned with your goals.
              </p>
            </div>
            <div id="task-form">
              <TaskForm
                editingTask={editingTask}
                onSave={handleSaveTask}
                onCancel={() => setEditingTask(null)}
                autoFocus={focusTaskForm}
                onAutoFocusComplete={() => setFocusTaskForm(false)}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
