import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/content/site";

type Props = {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const ProjectDialog = ({ project, open, onOpenChange }: Props) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-lg border border-white/[0.1] bg-[#09090B] p-0 text-[#F4F4F5] shadow-elevated">
        <div className="blueprint-grid border-b border-white/[0.08] px-6 py-7 sm:px-8">
          <div className="mono-label mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#71717A]">
            <span className="text-[#60A5FA]">{project.badge}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
          <DialogHeader className="text-left">
            <DialogTitle className="text-2xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="mt-2 max-w-2xl text-sm leading-6 text-[#A1A1AA]">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-7 px-6 py-7 sm:px-8">
          <section>
            <h3 className="mono-label mb-2 text-[#71717A]">Problem Statement</h3>
            <p className="text-sm leading-6 text-[#F4F4F5]/90">{project.problem}</p>
          </section>

          <section>
            <h3 className="mono-label mb-2 text-[#71717A]">System Architecture</h3>
            <p className="text-sm leading-6 text-[#F4F4F5]/90">{project.architecture}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {project.blueprintNodes.map((node, index) => (
                <div key={node.id} className="flex items-center gap-2">
                  <div className="rounded-md border border-white/[0.08] bg-[#111114] px-3 py-2">
                    <div className="text-xs font-medium text-[#F4F4F5]">{node.label}</div>
                    <div className="font-mono text-[10px] text-[#71717A]">{node.sublabel}</div>
                  </div>
                  {index < project.blueprintNodes.length - 1 && (
                    <span aria-hidden="true" className="font-mono text-xs text-[#71717A]">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-8 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            <section>
              <h3 className="mono-label mb-3 text-[#71717A]">Key Engineering Decisions</h3>
              <ul className="space-y-2.5">
                {project.decisions.map((item, index) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-[#A1A1AA]">
                    <span className="mt-0.5 font-mono text-[11px] text-[#60A5FA]">
                      0{index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="mono-label mb-3 text-[#71717A]">
                Security &amp; Reliability Highlights
              </h3>
              <ul className="space-y-2.5">
                {project.reliability.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-[#A1A1AA]">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="border-t border-white/[0.08] pt-6">
            <h3 className="mono-label mb-3 text-[#71717A]">Stack &amp; Key Specifications</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/[0.08] bg-[#141418] px-2.5 py-1 font-mono text-[11px] text-[#F4F4F5]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
            >
              <Github size={14} aria-hidden="true" />
              GitHub Repo
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
              >
                <ExternalLink size={14} aria-hidden="true" />
                Live Platform
              </a>
            )}
            <a
              href="#contact"
              onClick={() => onOpenChange(false)}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-zinc-100 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
            >
              Request Live Walkthrough
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
