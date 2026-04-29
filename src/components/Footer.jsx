import { SocialLinks } from "./SocialLinks";

const footerLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-page px-4 py-8 sm:px-5 md:px-6">
      <div className="ui-shell grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-3">
          <span className="font-display text-2xl tracking-[0.14em] text-text">PORTFOLIO</span>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 text-sm text-muted">
            {footerLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition duration-300 hover:text-text">
                {item.label}
              </a>
            ))}
          </nav>
          <SocialLinks variant="compact" />
        </div>
      </div>

      <div className="ui-shell mt-6 border-t border-border/60 pt-4 text-xs text-muted">
        © {new Date().getFullYear()} John Lewis Oliquiano. All rights reserved.
      </div>
    </footer>
  );
}
