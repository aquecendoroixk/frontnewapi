const formatter = new Intl.NumberFormat('pt-BR');

export function Metrics(){
  const items = [
    { label: 'Instancias conectadas', value: 0, accent: 'from-emerald-500/10 to-emerald-500/0 border-emerald-400/60' },
    { label: 'Instancias desconectadas', value: 0, accent: 'from-rose-500/10 to-rose-500/0 border-rose-400/60' },
    { label: 'Mensagens enviadas', value: 0, accent: 'from-sky-500/10 to-sky-500/0 border-sky-400/60' },
    { label: 'Execuções', value: 0, accent: 'from-amber-500/10 to-amber-500/0 border-amber-400/60' },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className={`rounded-2xl border bg-surface-800/60 p-5 shadow-lg shadow-black/20 border-slate-800 relative overflow-hidden`}
        >
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent}`} />
          <div className="relative">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">{item.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-100">{formatter.format(item.value)}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
