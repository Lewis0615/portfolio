"use client";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Internship } from "./components/Internship";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { TelegramChatWidget } from "./components/TelegramChatWidget";

export default function App() {
  return (
    <div className="bg-cream text-ink">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Internship />
      <Contact />
      <TelegramChatWidget />
      <Footer />
    </div>
  );
}
