import { useState } from "react";

import { useReveal } from "../hooks/useReveal";
import { SectionTitle } from "./SectionTitle";
import { SocialLinks } from "./SocialLinks";

const CONTACT_EMAIL = "johnlewisoliquiano0@gmail.com";

const contactLinks = [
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
    <section id="contact" className="ui-section border-t border-border/80 bg-surface/35 px-4 sm:px-5 md:px-6">
      <div className="ui-shell grid w-full gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          ref={headingRef}
          className="reveal space-y-6 opacity-0 translate-y-5 transition duration-700 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <SectionTitle
            eyebrow="Contact"
            title="Let&apos;s design websites your users actually enjoy using."
            description="Need a UI/UX partner for your next website? I can help transform requirements into intuitive flows and polished interfaces that are ready for development."
          />

          <div className="space-y-3 pt-2">
            {contactLinks.map((item) => (
              <a key={item.label} href={item.href} className="flex min-h-11 items-center gap-3 rounded-2xl border border-border bg-surface/80 px-4 py-3 text-sm text-text transition duration-300 hover:border-accent hover:shadow-[0_18px_50px_rgba(59,130,246,0.2)]">
                <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_6px_rgba(59,130,246,0.14)]" />
                <span className="min-w-20 font-medium text-muted">{item.label}</span>
                <span>{item.value}</span>
              </a>
            ))}
          </div>

          <SocialLinks />
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="reveal ui-panel grid gap-4 p-6 opacity-0 translate-y-5 [&.visible]:translate-y-0 [&.visible]:opacity-100"
        >
          <label className="grid gap-2 text-sm text-text">
            Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="ui-input"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-sm text-text">
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="ui-input"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-sm text-text">
            Message
            <textarea
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="ui-input min-h-[9.5rem] resize-y"
              placeholder="Tell me about your concerns, design details, or anything you want to share!"
            />
          </label>
          <button type="submit" className="ui-button mt-2 w-fit border border-accent/40 bg-accent px-5 text-sm font-medium text-white">
            Send
          </button>
          {formStatus ? <p className="text-sm text-muted">{formStatus}</p> : null}
        </form>
      </div>
    </section>
  );
}
