import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import HeroCanvas from "@/components/portfolio/HeroCanvas";
import { profile } from "@/lib/portfolio-data";

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      <div className="absolute inset-0 -z-20">
        <HeroCanvas />
      </div>
      <div className="grid-veil absolute inset-0 -z-10" />
      <div className="absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/25 blur-[150px] sm:h-[560px] sm:w-[560px]" />

      <div className="shell">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
            {profile.status} · {profile.location}
          </span>
        </div>

        <h1 className="mt-8 font-heading text-[clamp(3.1rem,13vw,9.5rem)] font-extrabold leading-[0.85] tracking-[-0.045em]">
          {profile.name}
        </h1>

        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg md:text-xl">
          {profile.headline}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            Contact for work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#work"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-primary/10"
          >
            View portfolio
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 hidden justify-center sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">Scroll</span>
      </div>
    </section>
  );
}