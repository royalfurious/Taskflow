import { useEffect, useState } from "react";
import Spinner from "./Spinner.jsx";

const ProfileModal = ({ isOpen, onClose, user, onSave, saving }) => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || "", email: user.email || "" });
      setMessage("");
    }
  }, [user, isOpen]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (form.name.trim().length < 2) {
      setMessage("Name must be at least 2 characters.");
      return;
    }

    const result = await onSave({
      name: form.name.trim(),
      email: form.email.trim(),
    });

    if (result) {
      setMessage("Profile updated successfully!");
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-ink">Edit Profile</h2>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 transition"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={saving}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:ring-2 focus:ring-ocean focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  disabled={saving}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 focus:ring-2 focus:ring-ocean focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="your@email.com"
                />
              </div>

              {message && (
                <p
                  className={`text-sm ${
                    message.includes("successfully")
                      ? "text-moss"
                      : "text-slate-500"
                  }`}
                >
                  {message}
                </p>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={saving}
                  className="flex-1 px-4 py-2 rounded-full border border-slate-300 text-slate-600 hover:border-slate-400 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-4 py-2 rounded-full bg-ocean text-white hover:bg-sky-500 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving && <Spinner size="sm" />}
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileModal;
