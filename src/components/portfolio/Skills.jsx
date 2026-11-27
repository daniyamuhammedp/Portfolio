import {
  Accessibility,
  Activity,
  Blocks,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Component,
  Container,
  Database,
  Frame,
  GitBranch,
  Layers,
  Network,
  Rocket,
  Server,
  Sparkles,
  Wind,
} from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { skillGroups } from "@/lib/portfolio-data";

const ICONS = {
  Accessibility,
  Activity,
  Blocks,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Component,
  Container,
  Database,
  Frame,
  GitBranch,
  Layers,
  Network,
  Rocket,
  Server,
  Sparkles,
  Wind,
};

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-white/8 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeader
            index="04"
            label="Capabilities"
            title="The stack I reach for."
            description="Grouped by where the work happens, from the database up to the last interaction."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-500 hover:border-white/20">
                <div className="flex items-baseline justify-between border-b border-white/8 pb-4">
                  <h3 className="font-heading text-base font-semibold tracking-tight">{group.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                    {group.caption}
                  </span>
                </div>

                <ul className="mt-4 grid gap-1">
                  {group.skills.map((skill) => {
                    const Icon = ICONS[skill.icon] ?? Code2;
                    return (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors duration-300 hover:bg-white/5"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-black/40 text-white/60 transition-colors duration-300 group-hover:border-primary/50 group-hover:text-primary">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </span>
                        <span className="text-sm text-white/80">{skill.name}</span>
                        <span className="ml-auto h-1 w-1 rounded-full bg-emerald-400/70" />
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}