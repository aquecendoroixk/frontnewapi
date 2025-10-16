import { Globe, KeyRound, PlusCircle, RefreshCcw, Settings2, User, Palette } from 'lucide-react';

export function Header({
  filter,
  onFilterChange,
  onOpenToken,
  onOpenPreset,
  onOpenWebhookPreset,
  onOpenCreate,
  onRefresh,
  onToggleTheme,
  loading,
}) {
  return (
    <header className="space-y-6 rounded-2xl border border-slate-800 bg-surface-800/60 p-6 shadow-lg shadow-slate-900/30">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">XK</h1>
          <p className="text-sm text-slate-400">
            Gerencie instancias, tokens e presets de forma centralizada.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenToken}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-700/80 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-primary-400 hover:text-primary-400"
          >
            <KeyRound size={16} />
            Token Global
          </button>
          <button
            type="button"
            onClick={onOpenPreset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-700/80 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
          >
            <User size={16} />
            Preset Perfil
          </button>
          <button
            type="button"
            onClick={onOpenWebhookPreset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-700/80 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-emerald-400"
          >
            <Globe size={16} />
            Preset Webhook
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-700/80 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-400 hover:text-violet-400"
          >
            <Palette size={16} />
            Tema
          </button>
          <button
            type="button"
            onClick={onOpenCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-success-500/90 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-success-400"
          >
            <PlusCircle size={16} />
            Criar Sessao
          </button>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-surface-700/80 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-primary-400 hover:text-primary-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} />
            Atualizar
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex flex-1 min-w-[220px] items-center gap-2 rounded-lg border border-slate-800 bg-surface-900/80 px-3 py-2 text-sm text-slate-300 ring-primary-400 transition focus-within:border-primary-400 focus-within:ring">
          <Settings2 size={16} className="text-slate-500" />
          <input
            type="text"
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
            placeholder="Filtrar por nome da instancia..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </label>
      </div>
    </header>
  );
}
