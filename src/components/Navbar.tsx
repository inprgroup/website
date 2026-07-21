const navItems = [
  { label: "Soluzioni", href: "#solutions" },
  { label: "ATHENA", href: "#athena" },
  { label: "Chi siamo", href: "#about" },
  { label: "Perché noi", href: "#why-us" },
  { label: "Ricerca", href: "#research" },
];
export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-950"
          aria-label="IN.PR. GROUP - Home"
        >
          IN.PR. GROUP
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Contattaci
        </a>
      </nav>
    </header>
  );
}