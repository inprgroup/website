const principles = [
  {
    number: "01",
    title: "Innovazione concreta",
    description:
      "Trasformiamo tecnologie emergenti in strumenti realmente utilizzabili nei processi aziendali.",
  },
  {
    number: "02",
    title: "Approccio multidisciplinare",
    description:
      "Uniamo tecnologia, organizzazione, analisi dei dati e conoscenza dei processi operativi.",
  },
  {
    number: "03",
    title: "Crescita sostenibile",
    description:
      "Progettiamo soluzioni modulari e scalabili, capaci di evolvere insieme alle imprese.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Chi siamo
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Tecnologia e competenze al servizio dell&apos;evoluzione
              aziendale.
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-600">
              IN.PR. GROUP nasce per sviluppare soluzioni digitali capaci di
              collegare tecnologia, intelligenza artificiale e processi
              aziendali.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Il nostro obiettivo è trasformare problemi operativi complessi in
              strumenti semplici, affidabili e orientati alla crescita,
              costruendo un ecosistema in cui persone e tecnologia possano
              lavorare insieme in modo più efficace.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50">
            {principles.map((principle, index) => (
              <article
                key={principle.number}
                className={`grid gap-5 p-8 sm:grid-cols-[70px_1fr] sm:p-10 ${
                  index !== principles.length - 1
                    ? "border-b border-slate-200"
                    : ""
                }`}
              >
                <span className="text-sm font-bold tracking-[0.2em] text-blue-600">
                  {principle.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {principle.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {principle.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-8 border-t border-slate-200 pt-12 sm:grid-cols-3">
          <div>
            <p className="text-3xl font-bold tracking-tight text-slate-950">
              AI-first
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Intelligenza artificiale integrata nei processi, non aggiunta come
              semplice accessorio.
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold tracking-tight text-slate-950">
              Human-centered
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Strumenti progettati intorno alle esigenze reali delle persone e
              delle organizzazioni.
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold tracking-tight text-slate-950">
              Built to scale
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Architetture modulari pronte a crescere insieme ai prodotti e ai
              clienti.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}