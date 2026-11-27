import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import Stat from "@/components/portfolio/Stat";
import { profile, stats } from "@/lib/portfolio-data";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeader index="01" label="About" title="A fresher who ships." />
        </Reveal>

        <div className="mt-12 grid items-start gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-primary/25 via-card to-background">
              <div className="grid-veil absolute inset-0" />
              <span className="relative font-heading text-[8rem] font-extrabold leading-none tracking-[-0.06em] text-white/90">
                {profile.initials}
              </span>
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                  {profile.role}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="text-lg leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">
                {profile.bio}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:gap-6">
                {stats.map((stat) => (
                  <Stat key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}