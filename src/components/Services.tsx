const services = [
  {
    title: "Artificial Intelligence",
    description:
      "Sviluppiamo assistenti intelligenti, automazioni AI e sistemi capaci di supportare le decisioni aziendali.",
  },
  {
    title: "Software & Digital Platforms",
    description:
      "Realizziamo applicazioni web e piattaforme digitali progettate per semplificare e ottimizzare i processi operativi.",
  },
  {
    title: "Business Transformation",
    description:
      "Accompagniamo le aziende nella digitalizzazione, nell'organizzazione dei processi e nell'innovazione tecnologica.",
  },
  {
    title: "Research & Innovation",
    description:
      "Investiamo nella ricerca di nuove tecnologie per creare strumenti innovativi orientati al futuro.",
  },
];

export default function Services() {
  return (
    <section
      id="solutions"
      className="bg-slate-50 py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Cosa facciamo
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
            Tecnologia progettata per far crescere le imprese.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            IN.PR. GROUP unisce competenze tecnologiche, intelligenza
            artificiale e innovazione per sviluppare soluzioni che aiutano le
            aziende a lavorare meglio, più velocemente e con maggiore controllo.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}