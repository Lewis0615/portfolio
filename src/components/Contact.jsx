import { useState } from "react";

import { useReveal } from "../hooks/useReveal";

const CONTACT_EMAIL = "johnlewisoliquiano0@gmail.com";

const links = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "LinkedIn", value: "https://www.linkedin.com/in/john-lewis-oliquiano", href: "https://www.linkedin.com/in/john-lewis-oliquiano-4171a4277/" },
];

export function Contact() {
  const headingRef = useReveal();
  const formRef = useReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFormStatus("Please complete all fields before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setFormStatus("Your email app is opening. If it didn't open, message me directly via the email link.");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="bg-ink px-5 py-24 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
        <div
          ref={headingRef}
          className="reveal space-y-6 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-accent">Contact</p>
          <h2 className="max-w-xl font-display text-4xl leading-tight text-white md:text-5xl">
            Let&apos;s design websites your users actually enjoy using.
          </h2>
          <div className="h-1 w-20 rounded-full bg-accent" />
          <p className="max-w-lg text-base leading-8 text-zinc-300">
            Need a UI/UX partner for your next website? I can help transform requirements into intuitive flows and polished interfaces that are ready for development.
          </p>

          <div className="space-y-3 pt-2">
            {links.map((item) => (
              <a key={item.label} href={item.href} className="flex items-center gap-3 text-sm text-zinc-200 transition hover:text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="min-w-20 font-medium text-zinc-400">{item.label}</span>
                <span>{item.value}</span>
              </a>
            ))}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="reveal grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <label className="grid gap-2 text-sm text-zinc-200">
            Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="h-11 rounded-xl border border-white/15 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-accent"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm text-zinc-200">
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="h-11 rounded-xl border border-white/15 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-accent"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm text-zinc-200">
            Message
            <textarea
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-accent"
              placeholder="Tell me about your concerns, design details, or anything you want to share!"
            />
          </label>
          <button type="submit" className="mt-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-px">
            Send
          </button>
          {formStatus ? <p className="text-sm text-zinc-300">{formStatus}</p> : null}
        </form>
      </div>
    </section>
  );
}
