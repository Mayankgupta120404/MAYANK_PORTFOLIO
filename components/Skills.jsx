import { skills, achievements } from "@/lib/data";
import { Award } from "lucide-react";

export default function Skills() {
  return (
    <section id="skills" className="section-pad py-24 border-t border-slate-line bg-ink-950/30">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <span className="eyebrow">// toolkit</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-paper leading-tight">
            Skills, by what they're for
          </h2>

          <div className="mt-10 space-y-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-mono text-xs uppercase tracking-wider text-teal-light">
                  {category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="text-sm text-paper/90 border border-slate-line px-3.5 py-1.5 hover:border-amber/60 hover:text-amber transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="eyebrow">// recognition</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-paper leading-tight">
            Achievements
          </h2>

          <div className="mt-10 space-y-0">
            {achievements.map((a) => (
              <div
                key={a.title}
                className="flex gap-4 py-4 border-t border-slate-line first:border-t-0"
              >
                <Award size={18} className="text-amber shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-paper font-medium leading-snug">{a.title}</h4>
                  <p className="mt-1 text-sm text-slate-soft leading-relaxed">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
