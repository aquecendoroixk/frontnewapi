import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { InstanceRow } from './InstanceRow';

const columns = [
  { key: 'instanceName', label: 'Nome' },
  { key: 'phoneConnected', label: 'Telefone' },
  { key: 'status', label: 'Status' },
  { key: 'messagesSent', label: 'Msgs enviadas' },
  { key: 'created', label: 'Criacao' },
  { key: 'actions', label: 'Acoes', sortable: false },
];

export function InstanceTable({
  items,
  loading,
  sort,
  onSort,
  processingAction,
  onApplyPreset,
  onQrCode,
  onPairingCode,
  onStart,
  onRestart,
  onDisconnect,
  onDelete,
  onConfig,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-surface-800/40 shadow-xl shadow-black/20">
      <table className="min-w-full divide-y divide-slate-800/80 text-left text-sm">
        <thead className="bg-surface-900/80 text-xs uppercase tracking-wider text-slate-400">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-medium">
                {column.sortable !== false ? (
                  <button
                    type="button"
                    onClick={() => onSort(column.key)}
                    className="inline-flex items-center gap-2 text-slate-300 transition hover:text-primary-400"
                  >
                    <span>{column.label}</span>
                    <SortIcon active={sort.field === column.key} direction={sort.direction} />
                  </button>
                ) : (
                  <span>{column.label}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-400">
                Carregando instancias...
              </td>
            </tr>
          ) : items.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-slate-500">
                Nenhuma instancia encontrada.
              </td>
            </tr>
          ) : (
            items.map((instance) => (
              <InstanceRow
                key={instance.instanceId}
                instance={instance}
                disabled={Boolean(
                  processingAction &&
                    (processingAction === 'create' ||
                      processingAction.endsWith(instance.instanceId)),
                )}
                onApplyPreset={onApplyPreset}
                onQrCode={onQrCode}
                onPairingCode={onPairingCode}
                onStart={onStart}
                onRestart={onRestart}
                onDisconnect={onDisconnect}
                onDelete={onDelete}
                onConfig={onConfig}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SortIcon({ active, direction }) {
  if (!active) {
    return <ArrowUpDown size={14} className="text-slate-600" />;
  }

  return direction === 'asc' ? (
    <ChevronUp size={14} className="text-primary-400" />
  ) : (
    <ChevronDown size={14} className="text-primary-400" />
  );
}
