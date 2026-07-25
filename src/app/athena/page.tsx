import Navbar from "@/components/Navbar";

const features = [
  "Gestione documentale centralizzata",
  "Workflow e automazione dei processi",
  "Dashboard e indicatori operativi",
  "AI Assistant per documenti e conoscenza aziendale",
  "Ambiente unico per team, attività e informazioni",
];

export default function AthenaPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <Navbar />
      <section className="relative overflow-hidden px-6 pb-24 pt-36 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(216,181,106,0.16),transparent_34%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex rounded-full border border-[#d8b56a]/35 bg-[#d8b56a]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#e4c47e]">IN.PR. GROUP presenta</span>
            <h1 className="mt-8 text-6xl font-bold tracking-tight sm:text-7xl">ATHENA</h1>
            <p className="mt-5 text-2xl font-medium leading-9 text-[#d8b56a]">La piattaforma intelligente per la digitalizzazione dei processi aziendali.</p>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">Un ambiente digitale unico per organizzare documenti, attività, workflow, automazioni, dati e conoscenza aziendale.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/athena/demo" className="rounded-full bg-[#d8b56a] px-7 py-3.5 text-sm font-bold text-[#07111f] transition hover:-translate-y-0.5 hover:bg-[#e4c47e]">Esplora la demo</a>
              <a href="/#contact" className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#d8b56a]/70 hover:text-[#e4c47e]">Richiedi informazioni</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/50">
            <img src="/images/athena-preview.png" alt="Interfaccia di presentazione ATHENA" className="w-full rounded-[1.4rem]" />
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-white/[0.03] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d8b56a]">Un unico ecosistema digitale</p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Dalla frammentazione al controllo.</h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => <div key={feature} className="rounded-3xl border border-white/10 bg-[#0b1728] p-7 text-lg font-medium text-slate-200">{feature}</div>)}
          </div>
        </div>
      </section>
    </main>
  );
}
