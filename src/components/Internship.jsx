import { useEffect, useState } from "react";

import { useReveal } from "../hooks/useReveal";

const internshipItems = [
  {
    number: "01",
    name: "UI/UX Designer Intern at Creciendo Philippines (600+ Render Hours)",
    description:
      "Supported the redesign of web design product flows by refining layouts, creating wireframes, and preparing polished handoff assets for development.",
    tags: ["UI Support", "Wireframes", "Prototyping"],
    images: ["/certificate.jpg", "/work1.jpg", "/work2.jpg" , "/work3.png", "/work4.png", "/work5.png"],
    featured: true,
  },
];

function InternshipCard({ internship }) {
  const ref = useReveal();
  const images = internship.images && internship.images.length > 0 ? internship.images : internship.image ? [internship.image] : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 2800);

    return () => clearInterval(intervalId);
  }, [images.length]);

  return (
    <article
      ref={ref}
      className="reveal overflow-hidden rounded-3xl border border-stone bg-white opacity-0 translate-y-5 transition duration-700 hover:-translate-y-1 hover:border-accent [&.visible]:translate-y-0 [&.visible]:opacity-100"
    >
      {images.length > 0 ? (
        <div className="relative h-100 overflow-hidden border-b border-stone bg-accent-pale sm:h-72 md:h-80 lg:h-156">
          {images.map((imageSrc, index) => (
            <img
              key={`${internship.name}-${imageSrc}-${index}`}
              src={imageSrc}
              alt={`${internship.name} preview ${index + 1}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                index === activeIndex ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
            />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-ink">
            Internship
          </span>
          {images.length > 1 ? (
            <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
              {images.map((_, index) => (
                <span
                  key={`${internship.name}-dot-${index}`}
                  className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-white/80"}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="space-y-4 p-7">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">{internship.number}</p>
        <h3 className="font-display text-3xl text-ink">{internship.name}</h3>
        <p className="text-sm leading-7 text-ink-light">{internship.description}</p>
        <div className="flex flex-wrap gap-2">
          {internship.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-accent/25 bg-accent-pale px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Internship() {
  const headingRef = useReveal();

  return (
    <section id="internship" className="border-t border-stone bg-cream px-5 py-24 md:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <div
          ref={headingRef}
          className="reveal space-y-5 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-accent">Internship Experience</p>
          <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink md:text-5xl">
            Hands-on internship work focused on web design, collaboration, and polished execution.
          </h2>
          <div className="h-1 w-20 rounded-full bg-accent" />
        </div>

        <div className="grid grid-cols-1 gap-5">
          {internshipItems.map((internship) => (
            <InternshipCard key={internship.name} internship={internship} />
          ))}
        </div>
      </div>
    </section>
  );
}
