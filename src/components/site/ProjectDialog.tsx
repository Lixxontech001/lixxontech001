import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Github, Layers, ShieldCheck, Wrench, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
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

type DossierTab = "Architecture" | "Security & Reliability" | "Stack & Trade-offs";

const dossierTabs: { id: DossierTab; icon: typeof Layers }[] = [
  { id: "Architecture", icon: Layers },
  { id: "Security & Reliability", icon: ShieldCheck },
  { id: "Stack & Trade-offs", icon: Wrench },
];

const ProjectDialog = ({ project, open, onOpenChange }: Props) => {
  const [activeTab, setActiveTab] = useState<DossierTab>("Architecture");

  useEffect(() => {
    if (open) {
      setActiveTab("Architecture");
    }
  }, [open, project?.slug]);

  if (!project) return null;

  const handleScopeSimilar = () => {
    onOpenChange(false);
    window.dispatchEvent(
      new CustomEvent("lixxon:select-track", { detail: project.matchedTrack }),
    );
    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideCloseButton
        className="flex h-[100dvh] w-full max-w-none flex-col gap-0 overflow-hidden rounded-none border-0 bg-[#09090B] p-0 text-[#F4F4F5] shadow-elevated sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-lg sm:border sm:border-white/[0.12]"
      >
        {/* Sticky Dossier Header */}
        <div className="blueprint-grid sticky top-0 z-20 shrink-0 border-b border-white/[0.08] px-5 pb-4 pt-5 sm:px-7 sm:pb-5 sm:pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mono-label mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[#71717A]">
                <span className="text-[#60A5FA]">{project.badge}</span>
                <span aria-hidden="true">·</span>
                <span>{project.role}</span>
              </div>
              <DialogHeader className="text-left">
                <DialogTitle className="text-xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-2xl">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="mt-1.5 max-w-2xl text-xs leading-5 text-[#A1A1AA] sm:text-sm sm:leading-6">
                  {project.summary}
                </DialogDescription>
              </DialogHeader>
            </div>

            <DialogClose
              aria-label="Close technical dossier"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/[0.12] bg-[#09090B]/90 text-[#F4F4F5] transition-colors hover:border-white/[0.24] hover:bg-[#111114]"
            >
              <X size={18} />
            </DialogClose>
          </div>

          {/* 3-Tab Technical Dossier Switcher */}
          <div
            role="tablist"
            aria-label="Technical dossier sections"
            className="mt-4 flex flex-wrap gap-1.5 sm:gap-2"
          >
            {dossierTabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors duration-150 ${
                    selected
                      ? "border-[#3B82F6]/60 bg-[#3B82F6]/15 text-[#60A5FA]"
                      : "border-white/[0.08] bg-[#09090B]/80 text-[#A1A1AA] hover:border-white/[0.18] hover:text-[#F4F4F5]"
                  }`}
                >
                  <Icon size={13} aria-hidden="true" />
                  <span>{tab.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Dossier Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {activeTab === "Architecture" && (
            <div role="tabpanel" className="space-y-6">
              <section>
                <h3 className="mono-label mb-2 text-[#71717A]">Problem Context</h3>
                <p className="text-sm leading-6 text-[#F4F4F5]/90">{project.problem}</p>
              </section>

              <section>
                <h3 className="mono-label mb-2 text-[#71717A]">System Blueprint</h3>
                <p className="text-sm leading-6 text-[#A1A1AA]">{project.architecture}</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {project.blueprintNodes.map((node, index) => (
                    <div
                      key={node.id}
                      className="rounded-md border border-white/[0.08] bg-[#111114] px-3 py-2.5"
                    >
                      <div className="mono-label text-[10px] text-[#71717A]">0{index + 1}</div>
                      <div className="mt-1 text-xs font-semibold text-[#F4F4F5]">{node.label}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
                        {node.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mono-label mb-3 text-[#71717A]">Data &amp; Request Flow</h3>
                <ol className="space-y-2.5">
                  {project.flowSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-3 rounded-md border border-white/[0.08] bg-[#111114] p-3 text-sm leading-6 text-[#A1A1AA]"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#60A5FA]">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          )}

          {activeTab === "Security & Reliability" && (
            <div role="tabpanel" className="space-y-6">
              <section>
                <h3 className="mono-label mb-3 text-[#71717A]">
                  Production Safeguards &amp; Boundaries
                </h3>
                <ul className="space-y-2.5">
                  {project.reliability.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 rounded-md border border-white/[0.08] bg-[#111114] p-3.5 text-sm leading-6 text-[#F4F4F5]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mono-label mb-3 text-[#71717A]">Key Engineering Decisions</h3>
                <ul className="space-y-2.5">
                  {project.decisions.map((item, index) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-[#A1A1AA]">
                      <span className="mt-0.5 font-mono text-[11px] text-[#60A5FA]">
                        0{index + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {activeTab === "Stack & Trade-offs" && (
            <div role="tabpanel" className="space-y-6">
              <section>
                <h3 className="mono-label mb-3 text-[#71717A]">Production Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/[0.08] bg-[#141418] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mono-label mb-3 text-[#71717A]">Key Specifications</h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  {project.keySpecs.map((spec) => (
                    <div
                      key={spec}
                      className="rounded-md border border-white/[0.08] bg-[#111114] px-3.5 py-2.5 text-xs font-medium text-[#F4F4F5]"
                    >
                      {spec}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-white/[0.1] bg-[#111114] p-4 sm:p-5">
                <div className="mono-label mb-2 text-[#60A5FA]">Architectural Trade-off</div>
                <div className="text-sm font-semibold text-[#F4F4F5]">
                  {project.tradeoff.decision}
                </div>
                <div className="mt-2 font-mono text-[11px] text-[#71717A]">
                  Alternative considered: {project.tradeoff.alternative}
                </div>
                <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                  {project.tradeoff.rationale}
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Sticky Dossier Footer */}
        <div className="sticky bottom-0 z-20 flex shrink-0 flex-wrap items-center gap-2.5 border-t border-white/[0.08] bg-[#09090B]/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <button
            type="button"
            onClick={handleScopeSimilar}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white sm:flex-initial"
          >
            Scope a Similar System
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/[0.24]"
          >
            <Github size={14} aria-hidden="true" />
            GitHub Repo
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/[0.12] bg-[#111114] px-4 text-xs font-medium text-[#60A5FA] transition-colors hover:border-white/[0.24] hover:text-[#F4F4F5]"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Live Platform
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
