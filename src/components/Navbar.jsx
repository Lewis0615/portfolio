import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#internship", label: "Internship" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...links.map((item) => item.href.replace("#", ""))];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.2, 0.35, 0.5, 0.65],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/70 transition-all duration-300 ${
        isScrolled ? "bg-page/85 shadow-[0_16px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl" : "bg-page/55 backdrop-blur-md"
      }`}
    >
      <nav className="ui-shell flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-5 md:px-6">
        <a href="#hero" className="font-display text-2xl tracking-[0.18em] text-text">
          PORTFOLIO
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`group flex min-h-11 flex-col items-center justify-center rounded-full px-2 text-sm font-medium transition duration-300 focus-visible:text-text ${
                activeSection === item.href.replace("#", "") ? "text-text" : "text-muted hover:text-text"
              }`}
            >
              {item.label}
              <span
                className={`mt-1 block h-0.5 rounded-full bg-accent transition-all duration-300 ${
                  activeSection === item.href.replace("#", "") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="ui-button ui-lift border border-border bg-surface px-4 text-sm font-medium text-text hover:border-accent"
          >
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          className="ui-button min-w-11 border border-border bg-surface px-4 text-sm font-medium text-text lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 rounded-full bg-current transition duration-300 ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 rounded-full bg-current transition duration-300 ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      <div className={`border-t border-border/60 bg-page/95 px-4 pb-4 pt-2 backdrop-blur-xl transition-all duration-300 lg:hidden ${isMenuOpen ? "max-h-[32rem] opacity-100" : "pointer-events-none max-h-0 overflow-hidden opacity-0"}`}>
        <div className="ui-shell grid gap-2">
          {links.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex min-h-11 items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "border-accent bg-surface text-text shadow-[0_18px_50px_rgba(59,130,246,0.2)]"
                    : "border-border bg-surface text-muted hover:border-accent hover:text-text"
                }`}
              >
                {item.label}
                <span className="text-accent">↗</span>
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="ui-button mt-2 w-full border border-accent/40 bg-accent px-4 text-sm font-medium text-white"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </header>
  );
}
