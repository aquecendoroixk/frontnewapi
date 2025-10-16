import { useEffect, useState } from 'react';
import { Modal } from './Modal';

const defaultPreset = {
  url: '',
  name: '',
  description: '',
};

export function PresetPerfilModal({
  open,
  initialPreset = defaultPreset,
  onSave,
  onClose,
}) {
  const [preset, setPreset] = useState(defaultPreset);

  useEffect(() => {
    setPreset({
      url: initialPreset.url ?? '',
      name: initialPreset.name ?? '',
      description: initialPreset.description ?? '',
    });
  }, [initialPreset, open]);

  const handleChange = (field) => (event) => {
    setPreset((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave?.(preset);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Preset de perfil"
      description="Defina nome, foto e descricao para aplicar rapidamente nas instancias."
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
            form="preset-perfil-form"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-400"
          >
            Salvar
          </button>
        </>
      }
    >
      <form id="preset-perfil-form" onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            URL da foto
          </label>
          <input
            type="url"
            value={preset.url}
            onChange={handleChange('url')}
            placeholder="https://..."
            className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-400/30"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Nome
          </label>
          <input
            type="text"
            value={preset.name}
            onChange={handleChange('name')}
            placeholder="Nome exibido"
            className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-400/30"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Descricao
          </label>
          <textarea
            value={preset.description}
            onChange={handleChange('description')}
            rows={3}
            placeholder="Digite uma descricao"
            className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-400/30"
          />
        </div>
      </form>
    </Modal>
  );
}
