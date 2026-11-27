import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-500 hover:border-white/25"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <Image
          src={project.image}
          alt={project.title}
          fittingType="fill"
          className="h-full w-full scale-[1.02] grayscale transition-all duration-900 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold tracking-tight">{project.title}</h3>
          <span className="font-mono text-[10px] text-white/35">{project.year}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/55"
            >
              {tech}
            </span>
          ))}
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/12 py-2.5 text-xs font-semibold text-foreground transition-colors duration-300 hover:border-primary/60 hover:bg-primary/10"
            >
              View project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-xl border-white/12 bg-[#08080a] p-0">
            <div className="overflow-hidden rounded-t-lg">
              <Image
                src={project.image}
                alt={project.title}
                fittingType="fill"
                className="aspect-[16/9] w-full"
              />
            </div>
            <div className="p-6">
              <DialogHeader>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                  <span>{project.category}</span>
                  <span className="h-px w-4 bg-white/20" />
                  <span className="text-white/40">{project.year}</span>
                </div>
                <DialogTitle className="mt-2 text-2xl">{project.title}</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </DialogDescription>
              </DialogHeader>

              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-white/75">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-4">
                <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                  {project.role}
                </span>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/55"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </motion.article>
  );
}