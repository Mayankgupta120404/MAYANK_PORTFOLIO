"use client";

import { profile } from "@/lib/data";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative section-pad pt-36 pb-20 bg-grid-lines bg-grid overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/95 to-ink-900 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="animate-fade-up opacity-0 [animation-delay:0.05s]">
          <span className="eyebrow">// available for full-time — 2027 grad</span>
        </div>

        <h1 className="mt-6 font-display font-medium leading-[1.02] text-paper animate-fade-up opacity-0 [animation-delay:0.15s]">
          <span className="block text-5xl sm:text-6xl lg:text-7xl">{profile.name}</span>
          <span className="block text-3xl sm:text-4xl lg:text-5xl text-slate-soft mt-2">
            {profile.headline}
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg sm:text-xl text-paper/90 font-medium animate-fade-up opacity-0 [animation-delay:0.25s]">
          {profile.tagline}
        </p>
        <p className="mt-3 max-w-xl text-slate-soft animate-fade-up opacity-0 [animation-delay:0.3s]">
          {profile.subline}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up opacity-0 [animation-delay:0.4s]">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 bg-amber text-ink-900 font-mono text-xs uppercase tracking-wider px-6 py-3.5 hover:bg-amber-light transition-colors"
          >
            View the work
            <ArrowDownRight size={15} className="group-hover:translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border border-slate-line text-paper font-mono text-xs uppercase tracking-wider px-6 py-3.5 hover:border-amber/60 hover:text-amber transition-colors"
          >
            Get in touch
            <ArrowUpRight size={15} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Signature: animated sparkline strip */}
        <div className="mt-16 border-t border-slate-line pt-6 animate-fade-up opacity-0 [animation-delay:0.5s]">
          <div className="flex items-center justify-between text-slate-soft">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Impact trendline · POWERGRID KPI throughput, 11 divisions
            </span>
            <span className="font-mono text-[11px] text-teal-light">live view</span>
          </div>
          <svg
            viewBox="0 0 800 90"
            className="w-full h-16 mt-3"
            preserveAspectRatio="none"
          >
            <polyline
              points="0,70 80,62 160,66 240,45 320,50 400,30 480,38 560,20 640,26 720,10 800,14"
              fill="none"
              stroke="#E8A33D"
              strokeWidth="2"
              strokeDasharray="600"
              className="animate-sparkline-draw"
            />
            {[0, 80, 160, 240, 320, 400, 480, 560, 640, 720, 800].map((x, i) => {
              const ys = [70, 62, 66, 45, 50, 30, 38, 20, 26, 10, 14];
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={ys[i]}
                  r="2.5"
                  fill="#3D8B8B"
                  className="opacity-70"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
