import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";

type ToastType = "success" | "error";
const ToastContext = createContext<{ addToast: (msg: string, type: ToastType) => void } | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<{id: number, msg: string, type: ToastType}[]>([]);

  const addToast = useCallback((msg: string, type: ToastType) => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map(t => (
          <div key={t.id} className={`flex items-center gap-2 p-4 rounded-lg border ${t.type === 'success' ? 'bg-gray-900 border-green-900 text-green-400' : 'bg-gray-900 border-red-900 text-red-400'}`}>
            {t.type === 'success' ? <CheckCircle size={18}/> : <AlertCircle size={18}/>}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};