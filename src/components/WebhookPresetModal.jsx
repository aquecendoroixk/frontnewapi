import { useEffect, useState } from 'react';
import { Modal } from './Modal';

const defaultPreset = {
  connected: '',
  disconnected: '',
  delivery: '',
  received: '',
  status: '',
  presence: '',
};

export function WebhookPresetModal({
  open,
  initialPreset = defaultPreset,
  onSave,
  onClose,
}) {
  const [preset, setPreset] = useState(defaultPreset);

  useEffect(() => {
    setPreset({
      connected: initialPreset.connected ?? '',
      disconnected: initialPreset.disconnected ?? '',
      delivery: initialPreset.delivery ?? '',
      received: initialPreset.received ?? '',
      status: initialPreset.status ?? '',
      presence: initialPreset.presence ?? '',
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
      title="Preset de webhooks"
      description="Defina URLs padrao para aplicar ao criar novas instancias."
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
            form="webhook-preset-form"
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-400"
          >
            Salvar
          </button>
        </>
      }
    >
      <form id="webhook-preset-form" onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div className="grid gap-3 md:grid-cols-2">
          <Field
            label="Webhook conectado"
            value={preset.connected}
            onChange={handleChange('connected')}
          />
          <Field
            label="Webhook desconectado"
            value={preset.disconnected}
            onChange={handleChange('disconnected')}
          />
          <Field
            label="Webhook entrega"
            value={preset.delivery}
            onChange={handleChange('delivery')}
          />
          <Field
            label="Webhook recebido"
            value={preset.received}
            onChange={handleChange('received')}
          />
          <Field
            label="Webhook status de mensagem"
            value={preset.status}
            onChange={handleChange('status')}
          />
          <Field
            label="Webhook presenca do chat"
            value={preset.presence}
            onChange={handleChange('presence')}
          />
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, value, onChange }) {
  return (
    <label className="space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <input
        value={value}
        onChange={onChange}
        placeholder="https://..."
        className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring focus:ring-sky-400/30"
      />
    </label>
  );
}
