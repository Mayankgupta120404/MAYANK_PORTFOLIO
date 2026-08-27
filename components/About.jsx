import { about, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad py-24 border-t border-slate-line">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">// about</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl text-paper leading-tight">
            The person behind the dashboards
          </h2>
          <p className="mt-4 font-mono text-xs text-slate-soft">{profile.resumeNote}</p>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-5 text-paper/85 text-base sm:text-lg leading-relaxed max-w-2xl">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-12 grid sm:grid-cols-2 gap-px bg-slate-line">
            {about.strengths.map((s) => (
              <div key={s.label} className="bg-ink-900 p-6">
                <h3 className="font-display text-paper text-lg">{s.label}</h3>
                <p className="mt-2 text-sm text-slate-soft leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
