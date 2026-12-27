import { useEffect } from 'react';
import { AlertTriangle, CheckCircle2, LogOut, Trash2, X, XCircle } from 'lucide-react';

export default function ConfirmModal({
  open,
  title = 'Are you sure?',
  itemName,
  description = 'This action cannot be undone.',
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  variant = 'danger',
  icon = 'trash',
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  const isWarning = variant === 'warning';
  const Icon =
    icon === 'cancel'
      ? XCircle
      : icon === 'check'
        ? CheckCircle2
        : icon === 'logout'
          ? LogOut
          : icon === 'warning'
            ? AlertTriangle
            : Trash2;

  return (
    <div
      className="modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel();
      }}
    >
      <div className="modal-card confirm-modal-card">
        <button
          type="button"
          className="icon-btn confirm-modal-close"
          onClick={onCancel}
          disabled={loading}
          aria-label="Close confirmation dialog"
        >
          <X size={16} />
        </button>

        <div className={`confirm-modal-icon ${isWarning ? 'warning' : 'danger'}`}>
          <Icon size={24} />
        </div>

        <h2 id="confirm-modal-title" className="confirm-modal-title">
          {title}
        </h2>

        <p id="confirm-modal-desc" className="confirm-modal-desc">
          {itemName && (
            <>
              You are about to remove{' '}
              <strong style={{ color: 'var(--color-dark)' }}>{itemName}</strong>.{' '}
            </>
          )}
          {description}
        </p>

        <div className="confirm-modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn ${isWarning ? 'btn-primary' : 'btn-danger'}`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
