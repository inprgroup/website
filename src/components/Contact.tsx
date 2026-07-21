const linkedinUrl = "https://www.linkedin.com/company/in-pr-group/";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-28 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] px-8 py-16 shadow-2xl backdrop-blur-sm md:px-16 md:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
              Costruiamo insieme
            </span>

            <h2 className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Trasformiamo le idee in soluzioni digitali concrete.
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-300">
              Raccontaci il tuo progetto, il processo che vuoi migliorare o la
              sfida che vuoi affrontare. IN.PR. GROUP sviluppa piattaforme,
              automazioni e soluzioni basate sull&apos;Intelligenza Artificiale.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:info@inprgroup.it"
                className="inline-flex min-w-48 items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/25"
              >
                Scrivici
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-48 items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
              >
                Seguici su LinkedIn
              </a>
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-slate-400 sm:flex-row sm:gap-8">
              <a
                href="mailto:info@inprgroup.it"
                className="transition hover:text-white"
              >
                info@inprgroup.it
              </a>

              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

              <span>Italia</span>

              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

              <span>Digital innovation company</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}