export default function Athena() {
  return (
    <section id="athena" className="overflow-hidden bg-[#07111f] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="inline-flex rounded-full border border-[#d8b56a]/35 bg-[#d8b56a]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#e4c47e]">Il primo prodotto di IN.PR. GROUP</span>
            <h2 className="mt-7 text-5xl font-bold tracking-tight sm:text-6xl">ATHENA</h2>
            <p className="mt-4 text-xl font-medium text-[#d8b56a]">La piattaforma intelligente per la digitalizzazione dei processi aziendali.</p>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">ATHENA unisce gestione documentale, workflow, automazione, analisi dei dati e Intelligenza Artificiale in un unico ambiente operativo progettato per professionisti e imprese.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/athena" className="rounded-full bg-[#d8b56a] px-7 py-3.5 text-sm font-bold text-[#07111f] transition hover:-translate-y-0.5 hover:bg-[#e4c47e]">Scopri ATHENA</a>
              <a href="/athena/demo" className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#d8b56a]/70 hover:text-[#e4c47e]">Esplora la demo</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-[#d8b56a]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/40">
              <img src="/images/athena-preview.png" alt="Anteprima della piattaforma ATHENA" className="w-full rounded-[1.4rem]" />
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {[
            { title: "AI Assistant", text: "Interroga documenti e dati aziendali attraverso un assistente intelligente." },
            { title: "Workflow & Documenti", text: "Centralizza attività, procedure e informazioni operative in un unico spazio." },
            { title: "Analytics", text: "Monitora processi e performance attraverso dashboard e indicatori evoluti." },
          ].map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:border-[#d8b56a]/35">
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-4 leading-7 text-slate-400">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
