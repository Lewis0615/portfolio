import { useEffect, useState } from "react";

import { useReveal } from "../hooks/useReveal";
import { SectionTitle } from "./SectionTitle";

const internshipItems = [
  {
    number: "01",
    name: "UI/UX Designer Intern at Creciendo Philippines",
    description:
      "Supported the redesign of web design product flows by refining layouts, creating wireframes, and preparing polished handoff assets for development.",
    tags: ["UI Support", "Wireframes", "Prototyping"],
    images: ["/certificate.jpg", "/work1.jpg", "/work2.jpg" , "/work3.png", "/work4.png", "/work5.png"],
    featured: true,
  },
];

function InternshipCard({ internship, index, onOpen }) {
  const ref = useReveal();
  const images = internship.images && internship.images.length > 0 ? internship.images : internship.image ? [internship.image] : [];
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
      <button type="button" onClick={() => onOpen(internship)} className="block w-full text-left">
        {images.length > 0 ? (
          <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-strong sm:aspect-[16/10] lg:aspect-[16/9]">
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
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-page/80 to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full border border-border bg-page/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-text backdrop-blur-sm">
              Click to view
            </span>
            {images.length > 1 ? (
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5">
                {images.map((_, index) => (
                  <span
                    key={`${internship.name}-dot-${index}`}
                    className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-6 bg-accent" : "w-1.5 bg-white/50"}`}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </button>
      <div className="space-y-4 p-6 sm:p-7">
        <p className="ui-section-label">{internship.number}</p>
        <h3 className="font-display text-3xl text-text">{internship.name}</h3>
        <p className="fluid-body text-muted">{internship.description}</p>
        <div className="flex flex-wrap gap-2">
          {internship.tags.map((tag) => (
            <span
              key={tag}
              className="ui-tag"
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

  function openProject(internship) {
    setViewerProject(internship);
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
    <section id="internship" className="ui-section border-t border-border/80 px-4 sm:px-5 md:px-6">
      <div className="ui-shell space-y-10">
        <div ref={headingRef} className="reveal opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100">
          <SectionTitle
            eyebrow="Internship Experience"
            title="Hands-on internship work focused on web design, collaboration, and polished execution."
            description="Presented as a timeline so the section reads like a real work-history entry instead of a duplicate project gallery."
          />
        </div>

        <div className="relative pl-6 sm:pl-8">
          <div className="absolute left-2 top-2 bottom-0 w-px bg-border sm:left-3" />
          {internshipItems.map((internship, index) => (
            <div key={internship.name} className="relative pb-6">
              <span className="absolute left-[-0.1rem] top-6 h-4 w-4 rounded-full border-2 border-accent bg-page shadow-[0_0_0_6px_rgba(59,130,246,0.14)] sm:left-[0.05rem]" />
              <InternshipCard internship={internship} index={index} onOpen={openProject} />
            </div>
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
