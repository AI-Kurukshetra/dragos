'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export type ToastTone = 'success' | 'error' | 'info' | 'warning';

export type Toast = {
  id: string;
  tone: ToastTone;
  message: string;
};

type ToastContextValue = {
  push: (toast: Omit<Toast, 'id'>) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
}

function ToastViewport({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: string) => void }) {
  return (
    <div className="fixed right-6 top-6 z-50 flex w-[320px] flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur ${
            toast.tone === 'success'
              ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
              : toast.tone === 'error'
                ? 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                : toast.tone === 'warning'
                  ? 'border-amber-400/40 bg-amber-500/10 text-amber-200'
                  : 'border-sky-400/40 bg-sky-500/10 text-sky-200'
          }`}
        >
          <div className="flex items-start justify-between gap-3 text-sm">
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              className="text-xs uppercase tracking-wide text-white/60 hover:text-white"
              aria-label="Dismiss notification"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (toast: Omit<Toast, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} dismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function FlashToasts() {
  const { push } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const success = searchParams.get('success');
    const error = searchParams.get('error');
    const info = searchParams.get('info');
    const warning = searchParams.get('warning');

    if (success) push({ tone: 'success', message: success });
    if (error) push({ tone: 'error', message: error });
    if (info) push({ tone: 'info', message: info });
    if (warning) push({ tone: 'warning', message: warning });

    if (success || error || info || warning) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('success');
      params.delete('error');
      params.delete('info');
      params.delete('warning');
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname);
    }
  }, [searchParams, push, router, pathname]);

  return null;
}
