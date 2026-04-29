const DEFAULT_SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Lewis0615", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
];

function Icon({ name }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.12-1.5-1.12-1.5-.92-.65.07-.64.07-.64 1.02.07 1.56 1.07 1.56 1.07.9 1.58 2.37 1.12 2.95.86.09-.67.35-1.12.64-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.1 9.1 0 0 1 12 7.78c.85 0 1.72.12 2.53.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.95-2.35 4.82-4.59 5.07.36.32.68.95.68 1.92v2.85c0 .27.18.59.69.48A10.05 10.05 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M20.5 20.5h-3.6v-5.6c0-1.33-.03-3.04-1.86-3.04-1.87 0-2.16 1.46-2.16 2.95v5.69H9.3V9h3.45v1.56h.05c.48-.9 1.64-1.86 3.38-1.86 3.62 0 4.29 2.38 4.29 5.48v6.32ZM5.34 7.44a2.08 2.08 0 1 1 0-4.16 2.08 2.08 0 0 1 0 4.16ZM3.54 20.5h3.6V9h-3.6v11.5ZM22.32 0H1.68C.75 0 0 .72 0 1.62v20.76C0 23.28.75 24 1.68 24h20.64c.93 0 1.68-.72 1.68-1.62V1.62C24 .72 23.25 0 22.32 0Z" />
    </svg>
  );
}

export function SocialLinks({ className = "", variant = "default", links = DEFAULT_SOCIAL_LINKS } = {}) {
  const rowClass = variant === "compact" ? "gap-2" : "gap-3";

  return (
    <div className={`flex flex-wrap ${rowClass} ${className}`.trim()}>
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className="ui-button border border-border bg-surface px-4 text-sm font-medium text-text hover:border-accent"
        >
          <Icon name={item.icon} />
          {item.label}
        </a>
      ))}
    </div>
  );
}