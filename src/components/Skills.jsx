import { useReveal } from "../hooks/useReveal";

const skills = [
  {
    title: "UI Design",
    description: "Clean, high-fidelity interfaces with visual hierarchy and brand consistency.",
    tags: ["Components", "Design Systems"],
    delayClass: "[transition-delay:60ms]",
  },
  {
    title: "UX Research",
    description: "Qualitative and quantitative insights to understand user behavior and friction.",
    tags: ["Interviews", "Usability Tests"],
    delayClass: "[transition-delay:120ms]",
  },
  {
    title: "Prototyping",
    description: "Clickable prototypes that simulate realistic product flows before development.",
    tags: ["Figma", "Interaction Flows"],
    delayClass: "[transition-delay:180ms]",
  },
  {
    title: "Information Architecture",
    description: "Clear content structure and navigation systems that reduce user confusion.",
    tags: ["Site Maps", "User Flows"],
    delayClass: "[transition-delay:240ms]",
  },
  {
    title: "Accessibility",
    description: "Designs user interfaces that are readable, keyboard-friendly, and meet contrast standards.",
    tags: ["Keyboard Navigation", "Contrast"],
    delayClass: "[transition-delay:300ms]",
  },
  {
    title: "Design Collaboration",
    description: "Close collaboration with product and engineering for smooth handoff and delivery.",
    tags: ["Handoff", "Agile"],
    delayClass: "[transition-delay:360ms]",
  },
];

function SkillCard({ skill }) {
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className={`reveal rounded-3xl border border-stone bg-white p-6 opacity-0 translate-y-5 transition duration-700 hover:-translate-y-1 hover:border-accent [&.visible]:translate-y-0 [&.visible]:opacity-100 ${skill.delayClass}`}
    >
      <h3 className="font-display text-2xl text-ink">{skill.title}</h3>
      <p className="mt-3 text-sm leading-7 text-ink-light">{skill.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-accent/25 bg-accent-pale px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-accent"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function Skills() {
  const headingRef = useReveal();

  return (
    <section id="skills" className="border-t border-stone bg-cream px-5 py-24 md:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <div
          ref={headingRef}
          className="reveal space-y-5 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-accent">Skills</p>
          <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink md:text-5xl">
            Strong end-to-end design skills focused on clarity and product impact.
          </h2>
          <div className="h-1 w-20 rounded-full bg-accent" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.title} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
