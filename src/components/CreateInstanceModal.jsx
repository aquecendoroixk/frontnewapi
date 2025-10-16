import { useEffect, useRef, useState } from 'react';
import { Modal } from './Modal';

const DEFAULT_CALL_MESSAGE = 'No momento nao consigo atender. Envie uma mensagem!';

const basePayload = {
  instanceName: '',
  callMessage: DEFAULT_CALL_MESSAGE,
  rejectCalls: true,
  automaticReading: false,
  webhookConnectedUrl: '',
  webhookDisconnectedUrl: '',
  webhookDeliveryUrl: '',
  webhookReceivedUrl: '',
  webhookStatusUrl: '',
  webhookPresenceUrl: '',
};

export function CreateInstanceModal({
  open,
  onClose,
  onCreate,
  loading = false,
  webhookPreset = {},
}) {
  const [payload, setPayload] = useState(basePayload);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    const presetValues = {
      webhookConnectedUrl: webhookPreset.connected ?? '',
      webhookDisconnectedUrl: webhookPreset.disconnected ?? '',
      webhookDeliveryUrl: webhookPreset.delivery ?? '',
      webhookReceivedUrl: webhookPreset.received ?? '',
      webhookStatusUrl: webhookPreset.status ?? '',
      webhookPresenceUrl: webhookPreset.presence ?? '',
    };

    if (open && !prevOpenRef.current) {
      setPayload({
        ...basePayload,
        ...presetValues,
      });
    }

    if (!open && prevOpenRef.current) {
      setPayload(basePayload);
    }

    prevOpenRef.current = open;
  }, [open, webhookPreset]);

  const handleChange = (field) => (event) => {
    setPayload((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const toggleBoolean = (field) => () => {
    setPayload((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!payload.instanceName.trim()) {
      alert('Informe o nome da instancia.');
      return;
    }

    onCreate?.({
      instanceName: payload.instanceName.trim(),
      callMessage: payload.callMessage.trim() || DEFAULT_CALL_MESSAGE,
      rejectCalls: Boolean(payload.rejectCalls),
      automaticReading: Boolean(payload.automaticReading),
      webhookConnectedUrl: payload.webhookConnectedUrl.trim(),
      webhookDisconnectedUrl: payload.webhookDisconnectedUrl.trim(),
      webhookDeliveryUrl: payload.webhookDeliveryUrl.trim(),
      webhookReceivedUrl: payload.webhookReceivedUrl.trim(),
      webhookStatusUrl: payload.webhookStatusUrl.trim(),
      webhookPresenceUrl: payload.webhookPresenceUrl.trim(),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Criar nova instancia"
      description="Preencha os dados iniciais para configurar uma nova sessao."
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
            form="create-instance-form"
            className="rounded-lg bg-success-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-success-400 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Criando...' : 'Criar instancia'}
          </button>
        </>
      }
    >
      <form id="create-instance-form" onSubmit={handleSubmit} className="space-y-4 text-sm">
        <label className="space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Nome da instancia
          </span>
          <input
            value={payload.instanceName}
            onChange={handleChange('instanceName')}
            placeholder="Minha instancia"
            className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-success-400 focus:outline-none focus:ring focus:ring-success-400/30"
            disabled={loading}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Mensagem para chamadas rejeitadas
          </span>
          <textarea
            rows={4}
            value={payload.callMessage}
            onChange={handleChange('callMessage')}
            placeholder={DEFAULT_CALL_MESSAGE}
            className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-success-400 focus:outline-none focus:ring focus:ring-success-400/30"
            disabled={loading}
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleCard
            title="Leitura automatica"
            description="Marca mensagens como lidas automaticamente."
            active={payload.automaticReading}
            onToggle={toggleBoolean('automaticReading')}
            disabled={loading}
          />
          <ToggleCard
            title="Rejeitar chamadas"
            description="Controle se chamadas recebidas devem ser rejeitadas."
            active={payload.rejectCalls}
            onToggle={toggleBoolean('rejectCalls')}
            disabled={loading}
          />
        </div>

        <section className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Webhooks
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            <WebhookInput
              label="Webhook conectado"
              value={payload.webhookConnectedUrl}
              onChange={handleChange('webhookConnectedUrl')}
              disabled={loading}
            />
            <WebhookInput
              label="Webhook desconectado"
              value={payload.webhookDisconnectedUrl}
              onChange={handleChange('webhookDisconnectedUrl')}
              disabled={loading}
            />
            <WebhookInput
              label="Webhook entrega"
              value={payload.webhookDeliveryUrl}
              onChange={handleChange('webhookDeliveryUrl')}
              disabled={loading}
            />
            <WebhookInput
              label="Webhook recebido"
              value={payload.webhookReceivedUrl}
              onChange={handleChange('webhookReceivedUrl')}
              disabled={loading}
            />
            <WebhookInput
              label="Webhook status de mensagem"
              value={payload.webhookStatusUrl}
              onChange={handleChange('webhookStatusUrl')}
              disabled={loading}
            />
            <WebhookInput
              label="Webhook presenca do chat"
              value={payload.webhookPresenceUrl}
              onChange={handleChange('webhookPresenceUrl')}
              disabled={loading}
            />
          </div>
        </section>
      </form>
    </Modal>
  );
}

function ToggleCard({ title, description, active, onToggle, disabled }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-surface-900/60 px-3 py-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        className={`inline-flex h-8 w-16 items-center rounded-full border px-1 transition ${
          active ? 'border-emerald-400 bg-emerald-500/20' : 'border-slate-700 bg-surface-900/80'
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
      >
        <span
          className={`h-6 w-6 rounded-full bg-slate-200 transition ${
            active ? 'translate-x-8 bg-emerald-400' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

function WebhookInput({ label, value, onChange, disabled }) {
  return (
    <label className="space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <input
        value={value}
        onChange={onChange}
        placeholder="https://..."
        disabled={disabled}
        className="w-full rounded-lg border border-slate-700 bg-surface-900/80 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-success-400 focus:outline-none focus:ring focus:ring-success-400/30 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </label>
  );
}
