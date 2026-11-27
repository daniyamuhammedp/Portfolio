import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/portfolio/ProjectCard";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { categories, projects } from "@/lib/portfolio-data";

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative border-t border-white/8 py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              index="03"
              label="Selected work"
              title="Three projects, built end to end."
              description="Internship and personal projects across React, Node, Django and PostgreSQL."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                    active === category
                      ? "border-primary/60 bg-primary/15 text-white"
                      : "border-white/12 text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div
          key={active}
          className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}