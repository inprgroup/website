const linkedinUrl = "https://www.linkedin.com/company/in-pr-group/";

const companyLinks = [
  { label: "Chi siamo", href: "#about" },
  { label: "Perché noi", href: "#why-us" },
  { label: "Ricerca", href: "#research" },
];

const solutionLinks = [
  { label: "Soluzioni", href: "#solutions" },
  { label: "ATHENA", href: "#athena" },
  { label: "Intelligenza Artificiale", href: "#solutions" },
];

const resourceLinks = [
  {
    label: "LinkedIn",
    href: linkedinUrl,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:info@inprgroup.it",
    external: false,
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-block text-xl font-bold tracking-tight text-white"
              aria-label="IN.PR. GROUP - Torna all'inizio"
            >
              IN.PR. GROUP
            </a>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Innovazione, Intelligenza Artificiale e piattaforme digitali per
              trasformare i processi e costruire il futuro operativo delle
              imprese.
            </p>

            <a
              href="mailto:info@inprgroup.it"
              className="mt-6 inline-block text-sm font-medium text-blue-400 transition hover:text-blue-300"
            >
              info@inprgroup.it
            </a>
          </div>

          <FooterColumn title="Azienda" links={companyLinks} />

          <FooterColumn title="Soluzioni" links={solutionLinks} />

          <FooterColumn title="Risorse" links={resourceLinks} />

          <FooterColumn title="Legale" links={legalLinks} />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 IN.PR. GROUP. Tutti i diritti riservati.</p>

          <p>Innovation · Technology · Research</p>
        </div>
      </div>
    </footer>
  );
}

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterColumnProps = {
  title: string;
  links: FooterLink[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}