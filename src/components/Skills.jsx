import { useReveal } from "../hooks/useReveal";
import { SectionTitle } from "./SectionTitle";

const skillGroups = [
  {
    category: "Frontend",
    description: "User-facing design and implementation work focused on responsive interfaces and interaction clarity.",
    items: [
      { title: "UI Design", tags: ["Components", "Design Systems"] },
      { title: "Responsive Layouts", tags: ["Mobile First", "Fluid Type"] },
      { title: "Accessibility", tags: ["Keyboard Navigation", "Contrast"] },
    ],
  },
  {
    category: "Tools",
    description: "The toolset used to design, document, and ship polished portfolio work.",
    items: [
      { title: "Figma", tags: ["Prototyping", "Design Systems"] },
      { title: "VScode", tags: ["Programming", "Development"] },
      { title: "Canva", tags: ["Content", "Presentation"] },
    ],
  },
];

function SkillCard({ item, category, index }) {
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className={`reveal ui-panel p-6 opacity-0 translate-y-5 [&.visible]:translate-y-0 [&.visible]:opacity-100 [transition-delay:var(--card-delay)]`}
      style={{ "--card-delay": `${index * 90}ms` }}
    >
      <p className="ui-section-label">{category}</p>
      <h3 className="mt-3 font-display text-2xl text-text">{item.title}</h3>
      <p className="fluid-body mt-3 text-muted">{skillGroups.find((group) => group.category === category)?.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span key={tag} className="ui-tag">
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
    <section id="skills" className="ui-section border-t border-border/80 px-4 sm:px-5 md:px-6">
      <div className="ui-shell space-y-10">
        <div ref={headingRef} className="reveal opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100">
          <SectionTitle
            eyebrow="Skills"
            title="Strong end-to-end design skills focused on clarity and product impact."
            description="The portfolio now groups capabilities into Frontend, Backend, and Tools so the stack reads like a real working profile instead of a flat tag list."
          />
        </div>

        <div className="grid-auto-fit">
          {skillGroups.flatMap((group) =>
            group.items.map((item, index) => (
              <SkillCard key={`${group.category}-${item.title}`} item={item} category={group.category} index={index} />
            )),
          )}
        </div>
      </div>
    </section>
  );
}