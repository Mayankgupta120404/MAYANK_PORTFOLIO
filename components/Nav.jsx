"use client";

import { useState, useEffect } from "react";
import { profile } from "@/lib/data";
import { Menu, X, Github, Linkedin } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink-900/90 backdrop-blur-md border-b border-slate-line" : "bg-transparent"
      }`}
    >
      <nav className="section-pad flex items-center justify-between h-16">
        <a href="#top" className="font-display font-semibold text-paper text-lg tracking-tight">
          {profile.initials}
          <span className="text-amber">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-wider text-slate-soft hover:text-paper transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-4 pl-2 border-l border-slate-line">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-soft hover:text-amber transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-soft hover:text-amber transition-colors"
            >
              <Linkedin size={17} />
            </a>
          </div>
          <a
            href="#contact"
            className="font-mono text-xs uppercase tracking-wider border border-amber/60 text-amber px-4 py-2 hover:bg-amber hover:text-ink-900 transition-colors"
          >
            Let's Talk
          </a>
        </div>

        <button
          className="md:hidden text-paper"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink-900 border-t border-slate-line px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-wider text-slate-soft hover:text-paper transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-5 pt-3 border-t border-slate-line">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-slate-soft hover:text-amber transition-colors font-mono text-xs uppercase tracking-wider"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-slate-soft hover:text-amber transition-colors font-mono text-xs uppercase tracking-wider"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
