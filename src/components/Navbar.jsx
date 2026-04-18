const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#internship", label: "Internship" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone/80 bg-cream/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#hero" className="font-display text-2xl tracking-wide text-ink">
          PORTFOLIO
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-light transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full border border-stone bg-white px-4 py-2 text-sm font-medium text-ink-light transition hover:-translate-y-px hover:border-accent hover:text-ink"
        >
          Let&apos;s Talk
        </a>
      </nav>
    </header>
  );
}
