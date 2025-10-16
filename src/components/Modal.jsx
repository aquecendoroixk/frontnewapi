import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export function Modal({
  open,
  title,
  description,
  children,
  onClose,
  footer,
  sizeClass = 'max-w-xl',
}) {
  useEffect(() => {
    const closeOnEsc = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    if (open) {
      document.addEventListener('keydown', closeOnEsc);
    }

    return () => {
      document.removeEventListener('keydown', closeOnEsc);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        className={`w-full ${sizeClass} rounded-2xl border border-slate-700 bg-surface-800/90 p-6 shadow-2xl backdrop-blur`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {title ? (
              <h2 className="text-lg font-semibold text-slate-50">{title}</h2>
            ) : null}
            {description ? (
              <p className="mt-1 text-sm text-slate-400">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-transparent p-1 text-slate-400 transition hover:bg-slate-700/60 hover:text-slate-100"
            aria-label="Fechar"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mt-4 space-y-4 text-sm text-slate-200">{children}</div>
        {footer ? <div className="mt-6 flex justify-end gap-2">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
