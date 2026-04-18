(() => {
  const reveals = document.querySelectorAll("[data-delay]");
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const portrait = document.querySelector("[data-portrait]");
  const fallback = document.querySelector(".portrait-fallback");

  if (portrait instanceof HTMLImageElement && fallback instanceof HTMLElement) {
    const hideFallback = () => {
      fallback.hidden = true;
      portrait.classList.remove("is-hidden");
    };

    const showFallback = () => {
      portrait.classList.add("is-hidden");
      fallback.hidden = false;
    };

    if (portrait.complete && portrait.naturalWidth > 0) {
      hideFallback();
    } else {
      portrait.addEventListener("load", hideFallback, { once: true });
      portrait.addEventListener("error", showFallback, { once: true });
    }
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px",
      },
    );

    reveals.forEach((element) => {
      const delay = element.getAttribute("data-delay") || "0ms";
      element.style.setProperty("--reveal-delay", delay);
      observer.observe(element);
    });
  } else {
    reveals.forEach((element) => {
      element.classList.add("is-visible");
    });
  }

  if (form instanceof HTMLFormElement && status instanceof HTMLElement) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const name = String(data.get("name") || "");
      const email = String(data.get("email") || "");
      const message = String(data.get("message") || "");

      const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

      status.textContent = "Opening your email client with a draft message...";
      window.location.href = `mailto:johnlewisoliquiano0@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
