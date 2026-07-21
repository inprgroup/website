const researchAreas = [
  {
    label: "01",
    title: "Applied Artificial Intelligence",
    description:
      "Studiamo applicazioni concrete dell’intelligenza artificiale nei processi aziendali, nella gestione documentale e nel supporto alle decisioni.",
  },
  {
    label: "02",
    title: "Process Automation",
    description:
      "Progettiamo sistemi capaci di ridurre attività manuali, errori operativi e tempi di esecuzione attraverso workflow intelligenti.",
  },
  {
    label: "03",
    title: "Data & Knowledge Systems",
    description:
      "Sviluppiamo modelli per organizzare, interrogare e valorizzare dati, documenti e conoscenza aziendale.",
  },
  {
    label: "04",
    title: "Digital Operations",
    description:
      "Analizziamo nuovi modelli operativi in cui persone, software e automazioni collaborano in modo coordinato.",
  },
];

export default function Research() {
  return (
    <section id="research" className="bg-slate-950 py-28 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Research & Innovation
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Sperimentiamo oggi le tecnologie che guideranno il lavoro di
              domani.
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-300">
              La ricerca è una componente centrale di IN.PR. GROUP. Studiamo
              nuovi strumenti, architetture e modelli operativi per trasformare
              l&apos;innovazione tecnologica in soluzioni realmente applicabili.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Ogni attività di ricerca nasce da un problema concreto e viene
              sviluppata con un approccio orientato alla sperimentazione,
              alla misurazione dei risultati e alla futura integrazione nei
              nostri prodotti.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {researchAreas.map((area) => (
              <article
                key={area.label}
                className="rounded-3xl border border-slate-800 bg-slate-900/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-slate-900"
              >
                <span className="text-sm font-bold tracking-[0.2em] text-blue-400">
                  {area.label}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-white">
                  {area.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Innovation pipeline
              </p>

              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                Ricerca, prototipazione, validazione, prodotto.
              </h3>

              <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                Le idee vengono trasformate in prototipi, testate su casi
                concreti e integrate progressivamente nell&apos;ecosistema
                tecnologico di IN.PR. GROUP.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Parliamo di innovazione
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}