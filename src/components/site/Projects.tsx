import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { projects, type Project } from "@/content/site";
import { Button } from "@/components/ui/button";
import ProjectDialog from "./ProjectDialog";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const ArchitectureSketch = ({ flow }: { flow: string[] }) => (
  <div className="blueprint-grid flex min-h-[190px] flex-col justify-between p-5 sm:p-6">
    <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
      <span className="inline-flex items-center gap-2"><GitBranch size={12} /> Architecture map</span>
      <span>Concept view</span>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {flow.map((node, index) => (
        <div key={node} className="relative min-w-0">
          <div className="flex min-h-[64px] flex-col justify-center border border-border bg-background/90 px-2.5 py-2 sm:px-3">
            <span className="font-mono text-[8px] text-muted-foreground">0{index + 1}</span>
            <span className="mt-1 break-words text-[10px] font-medium leading-4 text-foreground sm:text-[11px]">{node}</span>
          </div>
          {index < flow.length - 1 && index % 2 === 0 && <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden h-px w-2 bg-foreground/35 sm:block" />}
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
      <span>Portfolio project</span><span>System boundaries</span>
    </div>
  </div>
);

const Projects = () => {
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  const inspect = (project: Project) => {
    setActive(project);
    setOpen(true);
  };

  return (
    <section id="systems" className="section-anchor border-b border-border bg-card py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Selected systems</div>
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Architecture and portfolio builds.</h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">Four self directed case studies. Each preview is a conceptual map, with implementation notes available to inspect.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: reduced ? 0 : 0.22, delay: reduced ? 0 : index * 0.04, ease: "easeOut" }}
              className="card-hover flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-background"
            >
              <ArchitectureSketch flow={project.flow} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span>{project.category}</span><span aria-hidden="true">·</span><span>{project.year}</span><span aria-hidden="true">·</span><span>{project.role}</span>
                </div>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{project.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground">
                  {project.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4">
                  <Button type="button" size="sm" variant="default" onClick={() => inspect(project)}>
                    Inspect breakdown <ArrowUpRight size={14} />
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href="https://github.com/lixxontech001" target="_blank" rel="noreferrer noopener" aria-label={`Open Lixxon Tech GitHub profile for ${project.title}`}>
                      GitHub profile <ArrowUpRight size={14} />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">Want to review a specific implementation or discuss a similar system?</p>
          <Button asChild variant="outline" size="sm"><a href="#contact">Request a walkthrough <ArrowUpRight size={14} /></a></Button>
        </div>
      </div>
      <ProjectDialog project={active} open={open} onOpenChange={setOpen} />
    </section>
  );
};

export default Projects;
