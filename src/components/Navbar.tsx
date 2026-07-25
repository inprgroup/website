const navItems = [
  { label: "Soluzioni", href: "/#solutions" },
  { label: "ATHENA", href: "/athena" },
  { label: "Chi siamo", href: "/#about" },
  { label: "Perché noi", href: "/#why-us" },
  { label: "Ricerca", href: "/#research" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07111f]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="/#top" className="flex items-center gap-3" aria-label="IN.PR. GROUP - Home">
          <img src="/brand/inpr-group-logo.png" alt="IN.PR. GROUP" className="h-11 w-auto object-contain" />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-300 transition hover:text-[#d8b56a]">
              {item.label}
            </a>
          ))}
        </div>
        <a href="/#contact" className="rounded-full border border-[#d8b56a]/50 bg-[#d8b56a] px-5 py-2.5 text-sm font-semibold text-[#07111f] transition hover:-translate-y-0.5 hover:bg-[#e4c47e]">
          Contattaci
        </a>
      </nav>
    </header>
  );
}
