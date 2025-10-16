import { useEffect, useState } from 'react';
import { Modal } from './Modal';

const defaultConfig = {
  instanceName: '',
  callMessage: '',
  automaticReading: false,
  rejectCalls: false,
  webhookConnectedUrl: '',
  webhookDisconnectedUrl: '',
  webhookDeliveryUrl: '',
  webhookReceivedUrl: '',
  webhookStatusUrl: '',
  webhookPresenceUrl: '',
};

export function ConfigModal({
  open,
  instance,
  loading = false,
  saving = false,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(defaultConfig);

  useEffect(() => {
    if (!instance) {
      setForm(defaultConfig);
      return;
    }

    setForm({
      instanceName: instance.instanceName ?? '',
      callMessage: instance.callMessage ?? '',
      automaticReading: Boolean(instance.automaticReading),
      rejectCalls: Boolean(instance.rejectCalls),
      webhookConnectedUrl: instance.webhookConnectedUrl ?? '',
      webhookDisconnectedUrl: instance.webhookDisconnectedUrl ?? '',
      webhookDeliveryUrl: instance.webhookDeliveryUrl ?? '',
      webhookReceivedUrl: instance.webhookReceivedUrl ?? '',
      webhookStatusUrl: instance.webhookStatusUrl ?? '',
      webhookPresenceUrl: instance.webhookPresenceUrl ?? '',
    });
  }, [instance, open]);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const toggle = (field) => () => {
    setForm((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave?.(form);
  };

  const disabled = saving;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Configuracao da instancia"
      description="Consulte e edite os principais dados desta instancia."
      sizeClass="max-w-3xl"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500"
            disabled={saving}
          >
            Fechar
          </button>
          <button
            type="submit"
            form="config-modal-form"
            className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-primary-400 disabled:opacity-60"
            disabled={disabled}
          >
            {saving ? 'Salvando...' : 'Salvar alteracoes'}
          </button>
        </>
      }
    >
      {instance ? (
        <form id="config-modal-form" onSubmit={handleSubmit} className="space-y-6 text-sm">
          {loading ? (
            <div className="rounded-lg border border-slate-700 bg-surface-900/70 px-3 py-2 text-xs text-slate-300">
              Carregando dados atualizados...
            </div>
          ) : null}

          <section className="grid gap-4 md:grid-cols-2">
            <InfoField label="Instance ID" value={instance.instanceId ?? '--'} />
            <InfoField label="Token" value={instance.token ?? '--'} copyable />
          </section>

          <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
            <div className="space-y-4">
              <InputField
                label="Nome da instancia"
                value={form.instanceName}
                onChange={handleChange('instanceName')}
                placeholder="Minha instancia"
                disabled={disabled}
              />
              <TextAreaField
                label="Mensagem para chamadas rejeitadas"
                value={form.callMessage}
                onChange={handleChange('callMessage')}
                placeholder="No momento nao consigo atender. Envie uma mensagem!"
                rows={3}
                disabled={disabled}
              />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Flags
              </span>
              <div className="flex flex-wrap gap-3">
                <Toggle
                  label="Leitura automatica"
                  active={form.automaticReading}
                  onToggle={toggle('automaticReading')}
                  disabled={disabled}
                />
                <Toggle
                  label="Rejeitar chamadas"
                  active={form.rejectCalls}
                  onToggle={toggle('rejectCalls')}
                  disabled={disabled}
                />
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Webhooks
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              <InputField
                label="Webhook conectado"
                value={form.webhookConnectedUrl}
                onChange={handleChange('webhookConnectedUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
              <InputField
                label="Webhook desconectado"
                value={form.webhookDisconnectedUrl}
                onChange={handleChange('webhookDisconnectedUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
              <InputField
                label="Webhook entrega"
                value={form.webhookDeliveryUrl}
                onChange={handleChange('webhookDeliveryUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
              <InputField
                label="Webhook recebido"
                value={form.webhookReceivedUrl}
                onChange={handleChange('webhookReceivedUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
              <InputField
                label="Webhook status de mensagem"
                value={form.webhookStatusUrl}
                onChange={handleChange('webhookStatusUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
              <InputField
                label="Webhook presenca do chat"
                value={form.webhookPresenceUrl}
                onChange={handleChange('webhookPresenceUrl')}
                placeholder="https://..."
                disabled={disabled}
              />
            </div>
          </section>
        </form>
      ) : (
        <p className="text-slate-400">Nenhuma instancia selecionada.</p>
      )}
    </Modal>
  );
}

function InputField({ label, value, onChange, placeholder, disabled = false }) {
  return (
    <label className="space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring focus:ring-primary-400/30 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  disabled = false,
}) {
  return (
    <label className="space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none focus:ring focus:ring-primary-400/30 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}

function InfoField({ label, value, copyable }) {
  const handleCopy = async () => {
    if (!copyable || !value) return;
    try {
      await navigator.clipboard.writeText(value);
      alert('Copiado para a area de transferencia.');
    } catch {
      alert('Nao foi possivel copiar.');
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-slate-400">
        <span>{label}</span>
        {copyable && value ? (
          <button
            type="button"
            className="text-xs text-primary-400 transition hover:text-primary-300"
            onClick={handleCopy}
          >
            Copiar
          </button>
        ) : null}
      </div>
      <div className="w-full rounded-lg border border-slate-800 bg-surface-900/60 px-3 py-2 text-sm text-slate-200">
        {value ?? '--'}
      </div>
    </div>
  );
}

function Toggle({ label, active, onToggle, disabled = false }) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onToggle}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition ${
        active
          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
          : 'border-slate-700 bg-surface-900/60 text-slate-400 hover:border-slate-500'
      } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          active ? 'bg-emerald-400' : 'bg-slate-600'
        }`}
      />
      {label}
    </button>
  );
}
