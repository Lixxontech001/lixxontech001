import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Props = { project: Project | null; open: boolean; onOpenChange: (open: boolean) => void };

const ProjectDialog = ({ project, open, onOpenChange }: Props) => {
  const reduced = useReducedMotion();
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-md border-border bg-background p-0">
        <div className="blueprint-grid border-b border-border px-6 py-8 sm:px-8">
          <div className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            <span>Portfolio project</span><span aria-hidden="true">·</span><span>{project.year}</span><span aria-hidden="true">·</span><span>{project.role}</span>
          </div>
          <DialogHeader className="text-left">
            <DialogTitle className="font-display text-2xl font-semibold sm:text-3xl">{project.title}</DialogTitle>
            <DialogDescription className="max-w-2xl text-sm leading-6 text-muted-foreground">{project.summary}</DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-8 px-6 py-7 sm:px-8">
          <section>
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Problem</h3>
            <p className="text-sm leading-6 text-foreground/85">{project.problem}</p>
          </section>
          <section>
            <h3 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">System architecture</h3>
            <p className="text-sm leading-6 text-foreground/85">{project.architecture}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {project.flow.map((node, index) => (
                <div key={node} className="flex items-center gap-2">
                  <span className="border border-border bg-card px-2.5 py-2 text-xs text-foreground">{node}</span>
                  {index < project.flow.length - 1 && <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">→</span>}
                </div>
              ))}
            </div>
          </section>
          <div className="grid gap-8 sm:grid-cols-2">
            <section>
              <h3 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Engineering decisions</h3>
              <ul className="space-y-2">
                {project.decisions.map((item, index) => (
                  <motion.li key={item} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.16, delay: reduced ? 0 : index * 0.025 }} className="flex gap-2 text-sm leading-5 text-foreground/80">
                    <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span>{item}
                  </motion.li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Security and reliability</h3>
              <ul className="space-y-2">
                {project.reliability.map((item) => <li key={item} className="flex gap-2 text-sm leading-5 text-foreground/80"><span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />{item}</li>)}
              </ul>
            </section>
          </div>
          <section>
            <h3 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Technology</h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-foreground/85">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
          <div className="flex flex-wrap gap-3 border-t border-border pt-6">
            <Button asChild variant="outline" size="sm"><a href="https://github.com/lixxontech001" target="_blank" rel="noreferrer noopener"><Github size={14} /> GitHub profile</a></Button>
            <Button asChild variant="default" size="sm"><a href="#contact" onClick={() => onOpenChange(false)}>Request a live walkthrough <ArrowUpRight size={14} /></a></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
