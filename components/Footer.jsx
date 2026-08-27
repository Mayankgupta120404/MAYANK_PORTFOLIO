import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-pad py-8 border-t border-slate-line">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-slate-soft/70">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind.
        </p>
        <p className="font-mono text-[11px] text-slate-soft/70">{profile.location}</p>
      </div>
    </footer>
  );
}
