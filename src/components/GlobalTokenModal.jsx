import { useEffect, useState } from 'react';
import { Modal } from './Modal';

export function GlobalTokenModal({ open, initialToken, onSave, onClose }) {
  const [token, setToken] = useState(initialToken ?? '');

  useEffect(() => {
    setToken(initialToken ?? '');
  }, [initialToken, open]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave?.(token.trim());
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Token Global"
      description="Cole o token de integrador para autorizar as chamadas."
      sizeClass="max-w-lg"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500"
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="global-token-form"
            className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary-400"
          >
            Salvar
          </button>
        </>
      }
    >
      <form id="global-token-form" onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={token}
          onChange={(event) => setToken(event.target.value)}
          rows={5}
          placeholder="Bearer xxx..."
          className="w-full resize-none rounded-lg border border-slate-700 bg-surface-900/80 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring focus:ring-primary-400/30"
        />
      </form>
    </Modal>
  );
}
