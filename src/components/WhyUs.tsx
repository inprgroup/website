const stats = [
  {
    value: "AI",
    title: "Artificial Intelligence",
    description:
      "L'Intelligenza Artificiale è al centro di ogni prodotto che sviluppiamo.",
  },
  {
    value: "100%",
    title: "Custom Solutions",
    description:
      "Ogni piattaforma viene progettata sulle reali esigenze del cliente.",
  },
  {
    value: "∞",
    title: "Scalabilità",
    description:
      "Le nostre architetture crescono insieme alle aziende e ai loro processi.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="bg-white py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Perché IN.PR. GROUP
          </span>

          <h2 className="mt-4 text-5xl font-bold tracking-tight text-slate-950">
            Tecnologia costruita per creare valore.
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Non sviluppiamo semplicemente software. Costruiamo ecosistemi
            digitali in grado di migliorare il modo in cui aziende e
            professionisti lavorano ogni giorno.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-6xl font-black text-blue-600">
                {item.value}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}