import React from 'react';
import { useToastStore } from '../stores/toastStore';

const Toast: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  const toast = toasts[toasts.length - 1]; // Show latest

  return (
    <div className={`toast toast-${toast.type}`}>
      <span>{toast.message}</span>
      <button onClick={() => removeToast(toast.id)}>×</button>
    </div>
  );
};

export default Toast;