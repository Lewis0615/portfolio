import { useReveal } from "../hooks/useReveal";

export function About() {
  const headingRef = useReveal();
  const bodyRef = useReveal();

  return (
    <section id="about" className="bg-cream px-5 py-24 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-2 md:gap-16">

        {/* LEFT: Portrait with blob elements */}
        <div
          ref={headingRef}
          className="reveal opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <div className="relative flex items-end justify-center min-h-[32rem] overflow-visible pb-6 pt-10">

            {/* Large green blob — right/back */}
            <div className="absolute right-[-8%] top-[6%] w-[62%] h-[62%] bg-accent/20 rounded-[60%_40%_55%_45%/50%_60%_40%_55%]" />

            {/* Outline blob — bottom right */}
            <div className="absolute right-[4%] bottom-[8%] w-[52%] h-[42%] border-2 border-accent/25 rounded-[55%_45%_40%_60%/45%_60%_55%_40%]" />

            {/* Dark blob — left */}
            <div className="absolute left-[-4%] top-[28%] w-[42%] h-[42%] bg-ink/8 rounded-[45%_55%_60%_40%/55%_45%_50%_60%]" />

            <div className="relative z-20 rounded-[2.5rem] border border-white/70 bg-white/60 p-4 shadow-[0_24px_70px_rgba(26,25,22,0.16)] backdrop-blur-sm">
              <img
                src="/portrait.png"
                alt="John Lewis Oliquiano"
                className="block h-auto w-full max-w-[24rem] object-contain drop-shadow-[0_18px_30px_rgba(26,25,22,0.18)]"
              />
            </div>

            {/* Stat blob — top right: Years */}
            <div
              className="absolute right-[-2%] top-[16%] z-20 min-w-[8.5rem] px-5 py-4 text-white"
              style={{
                background: "var(--color-accent, #b07d2e)",
                borderRadius: "45% 55% 50% 55% / 50% 45% 60% 45%",
              }}
            >
              <p className="text-3xl font-bold leading-none">600+</p>
              <p className="text-sm font-medium mt-1">Render Hours</p>
              <p className="text-xs opacity-70 mt-0.5">UI/UX Designer Intern</p>
            </div>

            {/* Stat blob — left middle: Projects */}
            <div
              className="absolute left-[-2%] top-[40%] z-20 min-w-[9rem] px-5 py-4 text-white"
              style={{
                background: "#1a1a18",
                borderRadius: "50% 50% 45% 55% / 45% 55% 50% 50%",
              }}
            >
              <p className="text-3xl font-bold leading-none text-accent">3+</p>
              <p className="text-sm font-medium mt-1">Capstone Projects</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Text content */}
        <div
          ref={bodyRef}
          className="reveal space-y-6 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-accent">About Me</p>
          <h2 className="max-w-xl font-display text-4xl leading-tight text-ink md:text-5xl">
            Designing websites that are functional, user-friendly, and visually enduring.
          </h2>
          <div className="h-1 w-20 rounded-full bg-accent" />
          <p className="text-base leading-8 text-ink-light">
            I am John Lewis Oliquiano, a UI/UX Designer based in the Philippines. I focus on
            turning product goals into clear user experiences, from early research and wireframes
            to polished interfaces and production-ready handoff.
          </p>
          <p className="text-base leading-8 text-ink-light">
            My design process is rooted in empathy, structure, and collaboration. I help teams
            build products that feel confident and intuitive while still supporting growth and
            measurable outcomes.
          </p>

          <div className="divide-y divide-stone rounded-3xl border border-stone bg-white">
            {[
              ["Location", "Philippines"],
              ["Focus", "Web and mobile UI design"],
              ["Tools", "Figma, Framer, Canva, Capcut"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 px-5 py-4">
                <span className="text-sm font-medium text-ink-light">{label}</span>
                <span className="text-sm font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}