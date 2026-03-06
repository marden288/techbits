import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

const ICONS = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

export default function ToastContainer() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    state.toasts.forEach(t => {
      const timer = setTimeout(
        () => dispatch({ type: 'REMOVE_TOAST', id: t.id }),
        t.duration || 3000
      );
      return () => clearTimeout(timer);
    });
  }, [state.toasts, dispatch]);

  return (
    <div className="toast-container">
      {state.toasts.map(t => (
        <div
          key={t.id}
          className="toast"
          onClick={() => dispatch({ type: 'REMOVE_TOAST', id: t.id })}
        >
          <div className="toast-icon" style={{
            background: `rgba(${
              t.type === 'success' ? '0,214,143' :
              t.type === 'error'   ? '255,71,87' :
              t.type === 'warning' ? '255,179,71' : '0,144,255'
            },0.15)`
          }}>
            {ICONS[t.type] || '💬'}
          </div>
          <div>
            {t.title && <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{t.title}</div>}
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t.message}</div>
          </div>
        </div>
      ))}
    </div>
  );
}