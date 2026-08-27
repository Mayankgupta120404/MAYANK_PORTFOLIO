"use client";

import { kpiTicker } from "@/lib/data";

export default function KpiTicker() {
  const items = [...kpiTicker, ...kpiTicker];

  return (
    <div className="w-full border-y border-slate-line bg-ink-950/60 overflow-hidden">
      <div className="mask-fade-x">
        <div className="flex w-max animate-ticker-scroll py-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-8 whitespace-nowrap border-r border-slate-line/60"
            >
              <span className="font-mono text-amber text-sm font-semibold tabular-nums">
                {item.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-soft">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
