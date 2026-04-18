import { useEffect, useState } from "react";

import { useReveal } from "../hooks/useReveal";

const projectItems = [
  {
    number: "01",
    name: "A Web-Based Academic Document Request and Tracking System to Enhance Accessibility and Service Efficiency at SDSC",
    description:
      "A system that allows users to request, process, and track academic documents in real time, improving accessibility, reducing delays, and enhancing overall service efficiency.",
    tags: ["UI Design", "UX Research", "Design System"],
    images: ["/capstone1.png", "/landingpage-doc.png", "/admindashboard-doc.png"],
    featured: true,
  },
  {
    number: "02",
    name: "Visitor E-logbook and Monitoring System for SDSC",
    description:
      "Web-based system that digitally records and tracks visitor entries and exits in real time, improving security, simplifying log management, and ensuring efficient monitoring of all campus visitors.",
    tags: ["UI Design", "System Flow", "Landing Page"],
    images: ["/capstone2.png", "/loginpage-logbook.png"],
    featured: false,
  },
  {
    number: "03",
    name: "Manual Inventory System and Recorded Data: A Basis for Web-Based Inventory Management System for SDSC",
    description:
      "A web-based inventory management system designed to streamline inventory tracking and reporting for SDSC.",
    tags: ["UI Design", "System Flow", "Data Management"],
    images: ["/capstone3.png"],
    featured: false,
  },
];

function ProjectCard({ project }) {
  const ref = useReveal();
  const images = project.images && project.images.length > 0 ? project.images : project.image ? [project.image] : [];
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
              key={`${project.name}-${imageSrc}-${index}`}
              src={imageSrc}
              alt={`${project.name} preview ${index + 1}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                index === activeIndex ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
            />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-ink">
            Featured Work
          </span>
          {images.length > 1 ? (
            <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
              {images.map((_, index) => (
                <span
                  key={`${project.name}-dot-${index}`}
                  className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-white/80"}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="space-y-4 p-7">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">{project.number}</p>
        <h3 className="font-display text-3xl text-ink">{project.name}</h3>
        <p className="text-sm leading-7 text-ink-light">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-accent/25 bg-accent-pale px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-accent">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const headingRef = useReveal();

  return (
    <section id="projects" className="border-t border-stone bg-cream px-5 py-24 md:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <div
          ref={headingRef}
          className="reveal space-y-5 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-accent">Capstone Projects</p>
          <h2 className="max-w-3xl font-display text-4xl leading-tight text-ink md:text-5xl">
                Built capstone product based that present user needs, solutions, and product impact clearly.
          </h2>
          <div className="h-1 w-20 rounded-full bg-accent" />
        </div>

        <div className="grid grid-cols-1 gap-5">
          {projectItems.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
