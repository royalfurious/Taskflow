import React, { createContext, useCallback, useContext, useState } from "react";

const ToastContext = createContext(null);

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback((type, message, ttl = 4000) => {
    const id = ++idCounter;
    setToasts((t) => [...t, { id, type, message }]);
    if (ttl > 0) setTimeout(() => remove(id), ttl);
    return id;
  }, [remove]);

  const api = {
    success: (msg, ttl) => push("success", msg, ttl),
    error: (msg, ttl) => push("error", msg, ttl),
    info: (msg, ttl) => push("info", msg, ttl),
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`max-w-sm px-4 py-3 rounded-lg shadow-lg border flex items-start gap-3 ${
              t.type === "success"
                ? "bg-white border-green-100"
                : t.type === "error"
                ? "bg-white border-red-100"
                : "bg-white border-slate-100"
            }`}
          >
            <div className="flex-0 mt-0.5">
              {t.type === "success" && (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 13l-3-3 1.4-1.4L8 10.2l5.6-5.6L15 6l-7 7z" fill="#16a34a" />
                </svg>
              )}
              {t.type === "error" && (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 1a9 9 0 100 18A9 9 0 0010 1zm2.3 12.7L10 11.4 7.7 13.7 6.3 12.3 8.6 10 6.3 7.7 7.7 6.3 10 8.6l2.3-2.3 1.4 1.4L11.4 10l2.3 2.3-1.4 1.4z" fill="#dc2626" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <div className="text-sm text-ink">{t.message}</div>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContext;
