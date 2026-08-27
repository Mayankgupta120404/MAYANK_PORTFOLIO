import { profile } from "@/lib/data";
import { Mail, Linkedin, Github, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-pad py-28 border-t border-slate-line">
      <div className="max-w-6xl mx-auto text-center">
        <span className="eyebrow">// contact</span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl text-paper leading-tight max-w-3xl mx-auto">
          Have a role where data needs to earn its keep?
        </h2>
        <p className="mt-5 text-slate-soft max-w-xl mx-auto">
          I'm graduating in 2027 and open to full-time Data Analyst, Business Analyst, and
          Product Analyst roles — and internships before that. Reach out directly.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 bg-amber text-ink-900 font-mono text-xs uppercase tracking-wider px-7 py-4 hover:bg-amber-light transition-colors"
          >
            <Mail size={15} />
            {profile.email}
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-8">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-slate-soft hover:text-amber transition-colors font-mono text-xs uppercase tracking-wider"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-slate-soft hover:text-amber transition-colors font-mono text-xs uppercase tracking-wider"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center gap-2 text-slate-soft hover:text-amber transition-colors font-mono text-xs uppercase tracking-wider"
          >
            <Phone size={16} /> Call
          </a>
        </div>
      </div>
    </section>
  );
}
