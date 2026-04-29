import { useReveal } from "../hooks/useReveal";
import { useEffect, useState } from "react";
import { SocialLinks } from "./SocialLinks";

export function About() {
  const headingRef = useReveal();
  const bodyRef = useReveal();
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return undefined;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [resumeOpen]);
  const [resumeContent, setResumeContent] = useState("");

  useEffect(() => {
    if (!resumeOpen) return undefined;

    let cancelled = false;
    fetch("/resume.md")
      .then((res) => res.text())
      .then((text) => {
        if (!cancelled) setResumeContent(text);
      })
      .catch(() => {
        if (!cancelled) setResumeContent("Unable to load resume.");
      });

    return () => {
      cancelled = true;
    };
  }, [resumeOpen]);

  return (
    <section id="about" className="ui-section border-b border-border/80 px-4 sm:px-5 md:px-6">
      <div className="ui-shell grid w-full gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          ref={headingRef}
          className="reveal order-2 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100 lg:order-1"
        >
          <div className="relative flex min-h-[26rem] items-end justify-center overflow-visible pb-6 pt-8 sm:min-h-[32rem] lg:min-h-[38rem] lg:pt-10">
            <img
              src="/portrait.png"
              alt="John Lewis Oliquiano"
              className="relative z-20 block h-auto w-full max-w-[24rem] object-contain object-bottom sm:max-w-[26rem] lg:max-w-[28rem]"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}
            />

            <div className="absolute right-0 top-[14%] z-20 min-w-[8.5rem] rounded-[45%_55%_50%_55%/50%_45%_60%_45%] border border-accent/25 bg-accent px-5 py-4 text-white shadow-[0_18px_50px_rgba(59,130,246,0.28)] sm:right-[2%]">
              <p className="text-3xl font-bold leading-none">600+</p>
              <p className="mt-1 text-sm font-medium">Render Hours</p>
              <p className="mt-0.5 text-xs text-white/70">UI/UX Designer Intern</p>
            </div>

            <div className="absolute left-0 top-[40%] z-20 min-w-[9rem] rounded-[50%_50%_45%_55%/45%_55%_50%_50%] border border-border bg-surface-strong px-5 py-4 text-white shadow-[0_18px_45px_rgba(0,0,0,0.32)] sm:left-[2%]">
              <p className="text-3xl font-bold leading-none text-accent">3+</p>
              <p className="mt-1 text-sm font-medium">Capstone Projects</p>
            </div>
          </div>
        </div>

        <div
          ref={bodyRef}
          className="reveal order-1 space-y-6 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100 lg:order-2"
        >
          <p className="ui-section-label">About Me</p>
          <div className="ui-divider" />
          <p className="fluid-body text-muted">
            I am John Lewis Oliquiano, a UI/UX Designer based in the Philippines. I focus on
            turning product goals into clear user experiences, from research and wireframes
            to polished interfaces and production-ready handoff.
          </p>
          <p className="fluid-body text-muted">
            My design process is rooted in empathy, structure, and collaboration. I help teams
            build products that feel confident and intuitive while still supporting growth and
            measurable outcomes.
          </p>

          <SocialLinks />

          <div className="divide-y divide-border rounded-[1.75rem] border border-border bg-surface/90">
            {[
              ["Location", "Philippines"],
              ["Focus", "Web and Responsive UI design"],
              ["Tools", "Figma, Canva, Capcut, VScode"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 px-5 py-4">
                <span className="text-sm font-medium text-muted">{label}</span>
                <span className="text-sm font-medium text-text">{value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {resumeOpen ? (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-page/90 p-4 backdrop-blur-md">
          <div
            onClick={() => setResumeOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Close resume viewer"
            className="absolute inset-0 z-0"
          />

          <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-surface shadow-lg max-h-[80vh]">
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                <div>
                </div>
              </div>

            <div className="h-[70vh] overflow-auto bg-page p-4" style={{ WebkitOverflowScrolling: 'touch' }}>
              <div className="prose max-w-none text-text">
                <pre className="whitespace-pre-wrap text-sm">{resumeContent || "Loading resume..."}</pre>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}