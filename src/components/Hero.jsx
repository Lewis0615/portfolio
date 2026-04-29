"use client";

import { useEffect, useRef } from "react";

import { SocialLinks } from "./SocialLinks";

export function Hero() {
  const vantaRef = useRef(null);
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

  useEffect(() => {
    let isCancelled = false;
    let vantaEffect = null;

    function loadScript(src) {
      return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${src}"]`);

        if (existingScript) {
          if (existingScript.dataset.loaded === "true") {
            resolve();
            return;
          }

          if (src.includes("three.min.js") && window.THREE) {
            existingScript.dataset.loaded = "true";
            resolve();
            return;
          }

          if (src.includes("vanta.net.min.js") && window.VANTA?.NET) {
            existingScript.dataset.loaded = "true";
            resolve();
            return;
          }

          existingScript.addEventListener("load", () => resolve(), { once: true });
          existingScript.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
          return;
        }

        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.addEventListener("load", () => {
          script.dataset.loaded = "true";
          resolve();
        }, { once: true });
        script.addEventListener("error", () => reject(new Error(`Failed to load ${src}`)), { once: true });
        document.head.appendChild(script);
      });
    }

    async function setupVanta() {
      if (!vantaRef.current || !window.VANTA?.NET) {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js");
        await loadScript("https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.net.min.js");
      }

      if (isCancelled || !vantaRef.current || !window.VANTA?.NET) {
        return;
      }

      vantaEffect = window.VANTA.NET({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0x245893,
        backgroundColor: 0x000000,
      });
    }

    setupVanta().catch(() => {
      if (vantaRef.current) {
        vantaRef.current.style.background = "radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 28%), #0a0a0f";
      }
    });

    return () => {
      isCancelled = true;

      if (vantaEffect?.destroy) {
        vantaEffect.destroy();
      }
    };
  }, []);

  return (
    <section id="hero" className="ui-section relative isolate overflow-hidden border-b border-border/80 px-4 pt-28 sm:px-5 md:px-6 lg:pt-32">
      <div ref={vantaRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_28%),linear-gradient(180deg,rgba(10,10,15,0.08),rgba(10,10,15,0.88))]" aria-hidden="true" />
      <div className="ui-shell relative z-10 flex w-full flex-col gap-12 pb-8 lg:gap-16 lg:pb-12">
        <div className="flex justify-center">
          <div className="relative w-full max-w-5xl">
            <span className="pointer-events-none absolute left-1/2 top-[-20px] z-[1] -translate-x-1/2 whitespace-nowrap text-[clamp(2.9rem,8vw,8rem)] font-black leading-none tracking-[-0.08em] text-[rgba(38, 86, 163, 0.16)] drop-shadow-[0_0_18px_rgba(59,130,246,0.12)] sm:top-[-30px] sm:text-[clamp(3.5rem,9vw,8rem)]">
              John Lewis Oliquiano
            </span>

            <img
              src="/portrait.png"
              alt="Portrait of John Lewis Oliquiano"
              loading="lazy"
              className="relative z-[2] mx-auto mt-[60px] block h-[clamp(24rem,58vw,36rem)] w-full max-w-[28rem] object-contain object-bottom sm:max-w-[32rem] sm:h-[clamp(26rem,52vw,39rem)] lg:max-w-[34rem]"
              style={{ WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4 text-center lg:text-left">
            
            <div className="h-1 w-20 rounded-full bg-accent" />
            <p className="fluid-body mx-auto max-w-2xl text-muted lg:mx-0">
              Designing thoughtful digital experiences that blend clear user journeys, polished interfaces, and product decisions that move real business outcomes.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 lg:items-end">
            <div className="flex flex-wrap justify-center gap-4 lg:justify-end">
              <a
                href="#projects"
                className="ui-button border border-accent/50 bg-accent px-6 text-sm font-medium text-white"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="ui-button border border-border bg-surface px-6 text-sm font-medium text-text hover:border-accent"
              >
                Contact Me
              </a>
            </div>

            <SocialLinks className="justify-center lg:justify-end" />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[1.75rem] border border-border/35 bg-transparent px-4 py-4 sm:px-5">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-page via-page/80 to-transparent sm:w-28" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-page via-page/80 to-transparent sm:w-28" aria-hidden="true" />

          <div className="relative overflow-hidden">
            <div className="flex w-max gap-4 animate-[skills-marquee_24s_linear_infinite] motion-reduce:animate-none">
              {[...skills, ...skills].map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="ui-tag shrink-0"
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
