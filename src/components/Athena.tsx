export default function Athena() {
  return (
    <section
      id="athena"
      className="bg-slate-950 py-32 text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center lg:px-8">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold tracking-widest text-blue-300 uppercase">
          Il nostro prodotto
        </span>

        <h2 className="mt-8 max-w-4xl text-5xl font-bold tracking-tight lg:text-6xl">
          ATHENA
        </h2>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
          ATHENA è la piattaforma intelligente sviluppata da IN.PR. GROUP per
          supportare professionisti e aziende nella gestione delle attività
          quotidiane attraverso Intelligenza Artificiale, automazione e
          strumenti digitali evoluti.
        </p>

        <div className="mt-16 grid w-full gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="text-xl font-semibold">
              AI Assistant
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Un assistente intelligente capace di comprendere documenti,
              rispondere a domande e supportare il lavoro quotidiano.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="text-xl font-semibold">
              Knowledge Platform
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Centralizza documenti, procedure e conoscenza aziendale rendendo
              ogni informazione facilmente accessibile.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <h3 className="text-xl font-semibold">
              Automation Engine
            </h3>

            <p className="mt-4 text-slate-400 leading-7">
              Automatizza attività ripetitive, riduce gli errori e libera tempo
              per attività ad alto valore aggiunto.
            </p>
          </div>
        </div>

        <div className="mt-20 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600 to-cyan-500 px-10 py-10 shadow-2xl">
          <h3 className="text-3xl font-bold">
            Il futuro della produttività aziendale.
          </h3>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            ATHENA nasce con l'obiettivo di diventare un ecosistema digitale
            capace di integrare Intelligenza Artificiale, gestione documentale,
            automazione dei processi e supporto decisionale in un'unica
            piattaforma.
          </p>
        </div>
      </div>
    </section>
  );
}