import {
  Globe,
  KeyRound,
  Play,
  Power,
  QrCode,
  RotateCcw,
  Settings,
  Trash2,
  User,
} from 'lucide-react';

function formatStatus(instance) {
  if (!instance) return 'Desconectada';

  if (instance.connected === true) return 'Conectada';
  if (instance.connected === false) return 'Desconectada';

  const normalized = String(instance.status ?? '').toLowerCase();
  if (normalized === 'connecting') return 'Conectando';
  if (normalized === 'connected') return 'Conectada';
  if (normalized === 'disconnected') return 'Desconectada';

  return 'Desconectada';
}

const statusBadgeClass = (instance) => {
  const status = formatStatus(instance);
  if (status === 'Conectada') {
    return 'bg-success-500/20 text-success-400 border-success-500/40';
  }
  if (status === 'Conectando') {
    return 'bg-warning-500/20 text-warning-300 border-warning-500/40';
  }
  return 'bg-danger-500/20 text-danger-400 border-danger-500/40';
};

const baseActionClass =
  'rounded-md border border-slate-700/80 bg-surface-900/80 p-2 text-slate-300 transition';

const disabledActionClass =
  'opacity-50 cursor-not-allowed border-slate-700/80 text-slate-500 pointer-events-none';

function actionClasses(disabled, hoverClasses) {
  return `${baseActionClass} ${disabled ? disabledActionClass : hoverClasses}`;
}

export function InstanceRow({
  instance,
  disabled = false,
  onApplyPreset,
  onQrCode,
  onPairingCode,
  onStart,
  onRestart,
  onDisconnect,
  onDelete,
  onConfig,
}) {
  const createdAt = instance?.created
    ? new Date(instance.created).toLocaleString('pt-BR')
    : '--';

  const phone =
    instance?.phoneConnected ??
    instance?.connectedPhone ??
    instance?.phone ??
    '--';

  return (
    <tr className="border-b border-slate-800/60 bg-surface-800/40 text-sm last:border-none hover:bg-surface-700/40">
      <td className="px-4 py-3 font-medium text-slate-100">
        <div className="flex flex-col">
          <span>{instance.instanceName || 'Sem nome'}</span>
          <span className="text-xs text-slate-500">{instance.instanceId}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-slate-300">{phone}</td>
      <td className="px-4 py-3">
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium ${statusBadgeClass(instance)}`}
        >
          <Globe size={12} />
          {formatStatus(instance)}
        </span>
      </td>
      <td className="px-4 py-3 text-center text-slate-300">
        {instance.messagesSent ?? 0}
      </td>
      <td className="px-4 py-3 text-slate-300">{createdAt}</td>
      <td className="px-2 py-3">
        <div className="flex flex-wrap items-center gap-2 text-slate-300">
          <button
            type="button"
            onClick={() => onApplyPreset(instance)}
            disabled={disabled}
            className={actionClasses(disabled, 'hover:border-sky-400 hover:text-sky-400')}
            title="Preset de perfil"
          >
            <User size={18} />
          </button>
          <Separator />
          <button
            type="button"
            onClick={() => onQrCode(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-primary-400 hover:text-primary-400',
            )}
            title="QR code"
          >
            <QrCode size={18} />
          </button>
          <button
            type="button"
            onClick={() => onPairingCode(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-emerald-400 hover:text-emerald-400',
            )}
            title="Codigo de pareamento"
          >
            <KeyRound size={18} />
          </button>
          <Separator />
          <button
            type="button"
            onClick={() => onStart?.(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-success-400 hover:text-success-400',
            )}
            title="Iniciar"
          >
            <Play size={18} className={disabled ? "text-slate-400" : "text-emerald-400"} />
          </button>
          <button
            type="button"
            onClick={() => onRestart(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-warning-400 hover:text-warning-400',
            )}
            title="Reiniciar"
          >
            <RotateCcw size={18} className={disabled ? "text-slate-400" : "text-amber-400"} />
          </button>
          <button
            type="button"
            onClick={() => onDisconnect(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-rose-400 hover:text-rose-400',
            )}
            title="Desconectar"
          >
            <Power size={18} className={disabled ? "text-slate-400" : "text-rose-400"} />
          </button>
          <Separator />
          <button
            type="button"
            onClick={() => onDelete(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-rose-400 hover:text-rose-400',
            )}
            title="Excluir"
          >
            <Trash2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => onConfig(instance)}
            disabled={disabled}
            className={actionClasses(
              disabled,
              'hover:border-slate-400 hover:text-slate-100',
            )}
            title="Configuracoes"
          >
            <Settings size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}

function Separator() {
  return <span className="h-6 w-px bg-slate-700/80" />;
}

