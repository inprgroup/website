export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-36 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:64px_64px] opacity-35"
      />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-20 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <span className="mb-7 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur">
          Tecnologia, AI e trasformazione operativa
        </span>

        <h1 className="max-w-6xl text-balance text-5xl font-bold tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-8xl">
          Costruiamo il futuro operativo delle imprese.
        </h1>

        <p className="mt-8 max-w-3xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl">
          IN.PR. GROUP sviluppa piattaforme digitali, automazioni intelligenti
          e soluzioni strategiche per semplificare i processi, migliorare le
          decisioni e accelerare la crescita.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <a
            href="#athena"
            className="rounded-full bg-slate-950 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Scopri ATHENA
          </a>

          <a
            href="#about"
            className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50"
          >
            Scopri IN.PR. GROUP
          </a>
        </div>

        <div className="mt-20 grid w-full max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-blue-700">
              Digital Platforms
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Software progettato per rendere i processi aziendali più
              semplici, tracciabili e scalabili.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-blue-700">
              Artificial Intelligence
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Automazioni e strumenti intelligenti integrati nelle attività
              operative quotidiane.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-blue-700">
              Business Transformation
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tecnologia, organizzazione e strategia connesse in un unico
              ecosistema.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}