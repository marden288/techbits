import { useApp } from '../context/AppContext';

export function useToast() {
  const { dispatch } = useApp();

  const showToast = (type, title, message, duration = 3000) => {
    dispatch({ type: 'ADD_TOAST', toast: { type, title, message, duration } });
  };

  return {
    success: (title, message, duration) => showToast('success', title, message, duration),
    error: (title, message, duration) => showToast('error', title, message, duration),
    info: (title, message, duration) => showToast('info', title, message, duration),
    warning: (title, message, duration) => showToast('warning', title, message, duration),
  };
}