import { experience, leadership, education } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad py-24 border-t border-slate-line">
      <div className="max-w-6xl mx-auto">
        <span className="eyebrow">// experience</span>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl text-paper leading-tight max-w-2xl">
          Roles where the data had to hold up under real stakeholders.
        </h2>

        <div className="mt-12 space-y-0">
          {experience.map((e, i) => (
            <div
              key={e.role}
              className="grid lg:grid-cols-12 gap-6 py-10 border-t border-slate-line first:border-t-0"
            >
              <div className="lg:col-span-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-teal-light">
                  {e.period}
                </span>
                <h3 className="mt-2 font-display text-xl text-paper leading-snug">{e.role}</h3>
                <p className="mt-1 text-sm text-slate-soft">{e.org}</p>
                <p className="mt-0.5 text-xs text-slate-soft/70">{e.location}</p>
              </div>
              <div className="lg:col-span-9">
                <p className="text-paper/85 font-medium">{e.summary}</p>
                <ul className="mt-4 space-y-3">
                  {e.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-3 text-sm text-slate-soft leading-relaxed">
                      <span className="text-amber shrink-0 mt-0.5">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-wider text-slate-soft border border-slate-line px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leadership + Education */}
        <div className="mt-16 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-soft">
              Leadership & operating experience
            </span>
            <div className="mt-5 grid sm:grid-cols-3 gap-px bg-slate-line">
              {leadership.map((l) => (
                <div key={l.role} className="bg-ink-900 p-5">
                  <span className="font-mono text-[10px] text-teal-light uppercase tracking-wider">
                    {l.period}
                  </span>
                  <h4 className="mt-2 font-display text-base text-paper leading-snug">{l.role}</h4>
                  <p className="mt-1 text-xs text-slate-soft">{l.org}</p>
                  <p className="mt-2.5 text-xs text-slate-soft/90 leading-relaxed">{l.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-soft">
              Education
            </span>
            <div className="mt-5 border border-slate-line p-5">
              <h4 className="font-display text-base text-paper leading-snug">
                {education.degree}
              </h4>
              <p className="mt-1 text-xs text-slate-soft">{education.institute}</p>
              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-soft">
                <span>{education.period}</span>
                <span className="text-amber">{education.cgpa}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
