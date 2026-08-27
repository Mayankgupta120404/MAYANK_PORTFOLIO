import { projects } from "@/lib/data";
import { ArrowUpRight, Github, FileText } from "lucide-react";

function FeaturedProject({ project, index }) {
  const reversed = index % 2 === 1;
  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start py-16 border-t border-slate-line first:border-t-0 first:pt-0">
      <div className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}>
        <span className="font-mono text-[11px] text-teal-light uppercase tracking-wider">
          {project.period}
        </span>
        <h3 className="mt-3 font-display text-2xl sm:text-3xl text-paper leading-snug">
          {project.title}
        </h3>
        <p className="mt-3 text-amber/90 font-medium">{project.tagline}</p>
        <p className="mt-4 text-slate-soft leading-relaxed">{project.description}</p>

        {project.approach && (
          <ul className="mt-6 space-y-2.5">
            {project.approach.map((a, i) => (
              <li key={i} className="flex gap-3 text-sm text-paper/80">
                <span className="font-mono text-amber shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] uppercase tracking-wider text-slate-soft border border-slate-line px-2.5 py-1"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-4">
          {project.links?.github && (
            <a
              href={project.links.github}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-soft hover:text-amber transition-colors"
            >
              <Github size={14} /> Code
            </a>
          )}
          {project.links?.report && (
            <a
              href={project.links.report}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-soft hover:text-amber transition-colors"
            >
              <FileText size={14} /> Report
            </a>
          )}
        </div>
      </div>

      <div className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}>
        <div className="border border-slate-line bg-ink-950/50 p-8 h-full flex flex-col justify-center">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-soft mb-6">
            Modeled impact
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {project.impact?.map((im) => (
              <div key={im.label}>
                <div className="font-display text-3xl sm:text-4xl text-amber tabular-nums">
                  {im.metric}
                </div>
                <div className="mt-1.5 text-xs text-slate-soft leading-snug">{im.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MinorProject({ project }) {
  return (
    <div className="border border-slate-line p-6 hover:border-amber/50 transition-colors group">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] text-teal-light uppercase tracking-wider">
            {project.period}
          </span>
          <h4 className="mt-2 font-display text-lg text-paper">{project.title}</h4>
        </div>
        {project.links?.github && (
          <a href={project.links.github} aria-label={`${project.title} on GitHub`}>
            <ArrowUpRight
              size={18}
              className="text-slate-soft group-hover:text-amber group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </a>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-soft leading-relaxed">{project.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="font-mono text-[10px] uppercase tracking-wider text-slate-soft/80">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const minor = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section-pad py-24 border-t border-slate-line bg-ink-950/30">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">// featured work</span>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl text-paper leading-tight max-w-2xl">
          Three case studies where the number moved because of the analysis.
        </h2>

        <div className="mt-4">
          {featured.map((p, i) => (
            <FeaturedProject key={p.title} project={p} index={i} />
          ))}
        </div>

        {minor.length > 0 && (
          <div className="mt-8 pt-12 border-t border-slate-line">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-soft">
              Also on GitHub
            </span>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {minor.map((p) => (
                <MinorProject key={p.title} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
