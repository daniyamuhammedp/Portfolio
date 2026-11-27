import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { education, experience } from "@/lib/portfolio-data";

function Entry({ title, org, period, children }) {
  return (
    <div className="relative border-l border-white/12 pb-10 pl-6 last:pb-0">
      <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">{period}</p>
      <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground">{org}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/8 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeader
            index="02"
            label="Experience"
            title="Internships and learning."
            description="Two internships in testing and development, plus a full stack program in progress."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h4 className="eyebrow mb-6">Internships</h4>
            {experience.map((item) => (
              <Entry key={item.role} title={item.role} org={item.company} period={item.period}>
                <ul className="space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm text-white/75">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Entry>
            ))}
          </Reveal>

          <Reveal delay={0.08}>
            <h4 className="eyebrow mb-6">Education</h4>
            {education.map((item) => (
              <Entry key={item.title} title={item.title} org={item.place} period={item.period}>
                <p className="text-sm text-white/75">{item.note}</p>
              </Entry>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}