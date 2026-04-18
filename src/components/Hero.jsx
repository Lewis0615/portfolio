export function Hero() {
  const skills = [
    "UI Design",
    "UX Research",
    "Prototyping",
    "Information Architecture",
    "Design Systems",
    "Accessibility",
    "Mobile Interfaces",
    "Website Design",
  ];

  return (
    <section id="hero" className="relative flex min-h-screen items-center border-b border-stone bg-cream px-5 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 py-8 lg:gap-14 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-7">
          <span className="inline-flex w-fit rounded-full border border-accent/30 bg-accent-pale px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-accent animate-fade-up [animation-delay:100ms]">
            UI/UX Designer & Web Designer • Philippines
          </span>

          <h1 className="max-w-3xl text-5xl leading-[0.98] text-ink animate-fade-up md:text-7xl [animation-delay:200ms]">
            <span className="font-display">John Lewis </span>
            <span className="font-display text-accent">Oliquiano</span>
          </h1>

          <p className="max-w-2xl text-base leading-8 text-ink-light animate-fade-up md:text-lg [animation-delay:350ms]">
            Designing thoughtful digital experiences that blend clear user journeys, polished interfaces, and product decisions that move real business outcomes.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up [animation-delay:500ms]">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-px"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-stone bg-white px-6 py-3 text-sm font-medium text-ink transition hover:-translate-y-px hover:border-accent"
            >
              Get in touch
            </a>
          </div>
          </div>

          <div className="relative flex h-full items-end justify-center animate-fade-up [animation-delay:700ms]">
            {/* Decorative Background Elements */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {/* Large accent blob background */}
              <div className="absolute -bottom-20 -right-10 h-96 w-96 rounded-full bg-accent/8 blur-3xl"></div>

              {/* Accent circle accent element */}
              <div className="absolute -left-24 -top-32 h-64 w-64 rounded-full border-2 border-accent/20 opacity-60"></div>

              {/* Stone accent floating shapes */}
              <div className="absolute -bottom-10 -left-20 h-40 w-40 rounded-3xl bg-stone/10 blur-2xl rotate-45"></div>

              {/* Accent line accent */}
              <svg className="absolute -right-32 -top-20 h-96 w-96 opacity-30" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent" strokeDasharray="5,5" />
                <circle cx="100" cy="100" r="120" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent/30" />
              </svg>

              {/* Accent corner accent */}
              <div className="absolute right-0 top-10 h-32 w-32 border-r-2 border-t-2 border-accent/20"></div>
            </div>

            {/* Portrait Image */}
            <div className="relative z-10">
              <img
                src="/portrait.png"
                alt="Portrait of John Lewis Oliquiano"
                loading="lazy"
                className="h-[85vh] max-h-[700px] w-auto object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] px-5 py-4">
          <div className="mb-3 flex items-center justify-between gap-4">
          </div>

          <div className="relative overflow-hidden">
            <div className="flex w-max gap-4 animate-[skills-marquee_24s_linear_infinite] motion-reduce:animate-none">
              {[...skills, ...skills].map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="inline-flex shrink-0 items-center rounded-full border border-accent/20 bg-accent-pale px-4 py-2 text-sm font-medium text-ink"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
