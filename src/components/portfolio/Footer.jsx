import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

export default function Footer() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-white/10 py-10">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-sm font-semibold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.role} · {profile.location}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
            <div>
              <dt className="text-white/25">Local time</dt>
              <dd className="mt-1 text-white/70">{time} IST</dd>
            </div>
            <div>
              <dt className="text-white/25">Status</dt>
              <dd className="mt-1 flex items-center gap-1.5 text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open
              </dd>
            </div>
            <div>
              <dt className="text-white/25">Build</dt>
              <dd className="mt-1 text-white/70">v1.0.0</dd>
            </div>
          </dl>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono tracking-[0.08em]">Designed and built from scratch.</p>
        </div>
      </div>
    </footer>
  );
}