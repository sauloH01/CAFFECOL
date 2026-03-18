interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
}

export default function Toast({ message, type = 'info' }: ToastProps) {
  const styleMap = {
    success: 'bg-emerald-100 border-emerald-300 text-emerald-800',
    error: 'bg-red-100 border-red-300 text-red-700',
    info: 'bg-sky-100 border-sky-300 text-sky-700',
    warning: 'bg-amber-100 border-amber-300 text-amber-800',
  };

  return (
    <div
      role='status'
      aria-live='polite'
      className={`w-80 rounded-xl border p-3 text-sm font-medium shadow-lg ${styleMap[type]}`}
    >
      {message}
    </div>
  );
}
