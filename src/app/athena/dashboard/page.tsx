const menuItems = ["Dashboard", "Documenti", "Workflow", "Analytics", "AI Assistant"];
const metrics = [
  { label: "Processi attivi", value: "24", change: "+12%" },
  { label: "Documenti gestiti", value: "1.248", change: "+8%" },
  { label: "Automazioni eseguite", value: "386", change: "+19%" },
  { label: "Tempo risparmiato", value: "42h", change: "+14%" },
];

export default function AthenaDashboard() {
  return (
    <main className="min-h-screen bg-[#eef2f7] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="bg-[#07111f] p-6 text-white">
          <a href="/" aria-label="Torna a IN.PR. GROUP"><img src="/brand/inpr-group-logo.png" alt="IN.PR. GROUP" className="h-12 w-auto" /></a>
          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8b56a]">ATHENA</p>
            <nav className="mt-6 space-y-2">
              {menuItems.map((item, index) => <button key={item} className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition ${index === 0 ? "bg-[#d8b56a] text-[#07111f]" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>{item}</button>)}
            </nav>
          </div>
          <a href="/athena" className="mt-12 block rounded-xl border border-white/10 px-4 py-3 text-center text-sm text-slate-300 transition hover:border-[#d8b56a]/50 hover:text-[#e4c47e]">Esci dalla demo</a>
        </aside>
        <section className="p-6 sm:p-8 lg:p-10">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="text-sm font-semibold text-slate-500">ATHENA Workspace</p><h1 className="mt-1 text-3xl font-bold tracking-tight">Buongiorno, Paolo</h1></div>
            <div className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">Demo aziendale</div>
          </header>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => <article key={metric.label} className="rounded-3xl bg-white p-6 shadow-sm"><p className="text-sm font-medium text-slate-500">{metric.label}</p><div className="mt-3 flex items-end justify-between"><strong className="text-3xl">{metric.value}</strong><span className="text-sm font-semibold text-emerald-600">{metric.change}</span></div></article>)}
          </div>
          <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
            <article className="rounded-3xl bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between"><div><p className="text-sm font-medium text-slate-500">Panoramica operativa</p><h2 className="mt-1 text-xl font-bold">Attività settimanali</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">Ultimi 7 giorni</span></div>
              <div className="mt-8 flex h-56 items-end gap-4">
                {[45,68,52,84,61,92,76].map((height,index)=><div key={index} className="flex flex-1 flex-col items-center gap-3"><div className="w-full rounded-t-xl bg-[#d8b56a]" style={{height:`${height}%`}}/><span className="text-xs font-medium text-slate-400">{["L","M","M","G","V","S","D"][index]}</span></div>)}
              </div>
            </article>
            <article className="rounded-3xl bg-[#07111f] p-7 text-white shadow-sm">
              <p className="text-sm font-semibold text-[#d8b56a]">AI Assistant</p><h2 className="mt-2 text-2xl font-bold">Come posso aiutarti oggi?</h2><p className="mt-4 leading-7 text-slate-300">Analizza documenti, consulta la conoscenza aziendale o genera una sintesi delle attività aperte.</p>
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm text-slate-300">“Mostrami i workflow in ritardo e prepara un riepilogo.”</div>
              <button className="mt-5 w-full rounded-2xl bg-[#d8b56a] px-4 py-3 font-bold text-[#07111f]">Avvia assistente</button>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
