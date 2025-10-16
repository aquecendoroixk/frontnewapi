import { Modal } from './Modal';

export function QrCodeModal({ open, onClose, src }){
  const canShow = typeof src === 'string' && src.length > 0;
  return (
    <Modal open={open} onClose={onClose} title="QR Code" sizeClass="max-w-md"
      footer={(
        <>
          <button type="button" onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500">Fechar</button>
        </>
      )}
    >
      {canShow ? (
        <div className="flex flex-col items-center gap-3">
          <img src={src} alt="QR Code" className="rounded-lg border border-slate-700 bg-surface-900/70 p-2"/>
          <a href={src} target="_blank" rel="noreferrer" className="text-xs text-primary-400 hover:text-primary-300">Abrir em nova guia</a>
        </div>
      ) : (
        <div className="text-sm text-slate-400">Sem dados do QR Code.</div>
      )}
    </Modal>
  );
}
