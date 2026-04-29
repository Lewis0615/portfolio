import { useEffect, useState } from "react";

import { useReveal } from "../hooks/useReveal";
import { SectionTitle } from "./SectionTitle";

const projectItems = [
  {
    number: "01",
    name: "A Web-Based Academic Document Request and Tracking System",
    description:
      "A system that allows users to request, process, and track academic documents in real time, improving accessibility, reducing delays, and enhancing overall service efficiency.",
    tags: ["UI Design", "HTML", "CSS", "JavaScript", "PHP", "Bootstrap 5", "MySQL"],
    images: ["/capstone1.png", "/landingpage-doc.png", "/admindashboard-doc.png"],
    featured: true,
  },
  {
    number: "02",
    name: "Visitor E-logbook and Monitoring System",
    description:
      "Web-based system that digitally records and tracks visitor entries and exits in real time, improving security, simplifying log management, and ensuring efficient monitoring of all campus visitors.",
    tags: ["UI Design", "System Flow", "Landing Page", "HTML", "CSS", "JavaScript", "PHP", "Bootstrap 5", "MySQL"],
    images: ["/capstone2.png", "/loginpage-logbook.png"],
    featured: false,
  },
  {
    number: "03",
    name: "Web-Based Inventory Management System",
    description:
      "A web-based inventory management system designed to streamline inventory tracking and reporting for SDSC.",
    tags: ["UI Design", "System Flow", "HTML", "CSS", "JavaScript", "PHP", "Bootstrap 5", "MySQL"],
    images: ["/capstone3.png"],
    featured: false,
  },
];

function ProjectCard({ project, index, onOpen }) {
  const ref = useReveal();
  const images = project.images && project.images.length > 0 ? project.images : project.image ? [project.image] : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const delayClass = `[transition-delay:${(index + 1) * 90}ms]`;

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
      className={`reveal ui-panel overflow-hidden opacity-0 translate-y-5 transition duration-300 hover:-translate-y-1 hover:border-accent/70 [&.visible]:translate-y-0 [&.visible]:opacity-100 ${delayClass}`}
    >
      <button type="button" onClick={() => onOpen(project)} className="block w-full text-left">
        {images.length > 0 ? (
          <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-strong sm:aspect-[16/10] lg:aspect-[16/9]">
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
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page/80 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-border bg-page/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-text backdrop-blur-sm">
              Click to view
            </span>
            {images.length > 1 ? (
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                {images.map((_, index) => (
                  <span
                    key={`${project.name}-dot-${index}`}
                    className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-white/50"}`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </button>
      <div className="space-y-4 p-6 sm:p-7">
        <p className="ui-section-label">{project.number}</p>
        <h3 className="font-display text-3xl text-text">{project.name}</h3>
        <p className="fluid-body text-muted">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="ui-tag">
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
  const [viewerProject, setViewerProject] = useState(null);
  const [viewerIndex, setViewerIndex] = useState(0);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setViewerProject(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!viewerProject) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [viewerProject]);

  function openProject(project) {
    setViewerProject(project);
    setViewerIndex(0);
  }

  function closeViewer() {
    setViewerProject(null);
  }

  function goToPreviousImage() {
    if (!viewerProject?.images?.length) {
      return;
    }

    setViewerIndex((current) => (current - 1 + viewerProject.images.length) % viewerProject.images.length);
  }

  function goToNextImage() {
    if (!viewerProject?.images?.length) {
      return;
    }

    setViewerIndex((current) => (current + 1) % viewerProject.images.length);
  }

  return (
    <section id="projects" className="ui-section border-t border-border/80 px-4 sm:px-5 md:px-6">
      <div className="ui-shell space-y-10">
        <div ref={headingRef} className="reveal opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100">
          <SectionTitle
            eyebrow="Capstone Projects"
            title="Built capstone product based that present user needs, solutions, and product impact clearly."
            description="Each card now includes a summary, tech tags, and dedicated demo/source links so the section reads like a professional case-study list."
          />
        </div>

        <div className="grid-auto-fit">
          {projectItems.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} onOpen={openProject} />
          ))}
        </div>

        {viewerProject ? (
          <div className="fixed inset-0 z-[80] grid place-items-center bg-page/90 p-4 backdrop-blur-md">
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close image viewer"
              className="absolute inset-0 cursor-default"
            />

            <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_32px_120px_rgba(0,0,0,0.7)] max-h-[calc(100vh-2rem)]">
              <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
                <div>
                  <p className="ui-section-label">{viewerProject.number}</p>
                  <h3 className="mt-2 font-display text-2xl text-text">{viewerProject.name}</h3>
                </div>
                <button type="button" onClick={closeViewer} className="ui-button border border-border bg-page px-4 text-sm font-medium text-text hover:border-accent">
                  Close
                </button>
              </div>

              <div className="grid max-h-[calc(100vh-8rem)] gap-0 overflow-y-auto lg:grid-cols-[1.4fr_0.6fr] lg:overflow-hidden">
                <div className="relative min-h-[22rem] bg-black">
                  <img
                    src={viewerProject.images[viewerIndex]}
                    alt={`${viewerProject.name} large preview ${viewerIndex + 1}`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col gap-4 border-t border-border/70 p-5 lg:border-l lg:border-t-0">
                  <p className="fluid-body text-muted">{viewerProject.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {viewerProject.tags.map((tag) => (
                      <span key={tag} className="ui-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {viewerProject.images.length > 1 ? (
                    <div className="mt-auto flex items-center justify-between gap-3">
                      <button type="button" onClick={goToPreviousImage} className="ui-button border border-border bg-page px-4 text-sm font-medium text-text hover:border-accent">
                        Previous
                      </button>
                      <span className="text-xs uppercase tracking-[0.2em] text-muted">
                        {viewerIndex + 1} / {viewerProject.images.length}
                      </span>
                      <button type="button" onClick={goToNextImage} className="ui-button border border-border bg-page px-4 text-sm font-medium text-text hover:border-accent">
                        Next
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
