import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, GitBranch, Github } from "lucide-react";
import { projects, type BlueprintNode, type Project } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import ProjectDialog from "./ProjectDialog";

const BlueprintHeader = ({
  nodes,
  metrics,
  badge,
  onInspect,
  title,
}: {
  nodes: BlueprintNode[];
  metrics: { label: string; value: string }[];
  badge: string;
  onInspect: () => void;
  title: string;
}) => (
  <button
    type="button"
    onClick={onInspect}
    aria-label={`Inspect architecture dossier for ${title}`}
    className="blueprint-grid group/bp flex w-full flex-col justify-between gap-4 border-b border-white/[0.08] p-4 text-left transition-colors duration-150 hover:bg-[#18181D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B82F6] sm:gap-5 sm:p-6"
  >
    <div className="flex w-full flex-wrap items-center justify-between gap-2">
      <span className="mono-label inline-flex items-center gap-2 text-[#A1A1AA]">
        <GitBranch size={12} className="text-[#3B82F6]" aria-hidden="true" />
        System Blueprint
      </span>
      <span className="rounded border border-white/[0.08] bg-[#09090B]/90 px-2 py-0.5 font-mono text-[10.5px] text-[#A1A1AA] sm:text-[11px]">
        {badge}
      </span>
    </div>

    <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
      {nodes.map((node, index) => (
        <div key={node.id} className="relative min-w-0">
          <div className="flex h-full min-h-[64px] flex-col justify-between rounded-md border border-white/[0.08] bg-[#09090B]/95 px-2.5 py-2 transition-colors duration-150 group-hover/bp:border-white/[0.16]">
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] text-[#71717A]">0{index + 1}</span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  index === 1 ? "bg-[#3B82F6]" : "bg-zinc-600"
                }`}
              />
            </div>
            <div className="mt-1.5">
              <div className="truncate text-[11.5px] font-semibold leading-tight text-[#F4F4F5]">
                {node.label}
              </div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-[#71717A]">
                {node.sublabel}
              </div>
            </div>
          </div>
          {index < nodes.length - 1 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2.5 top-1/2 hidden h-px w-2.5 bg-white/[0.2] sm:block"
            />
          )}
        </div>
      ))}
    </div>

    <div className="grid w-full grid-cols-3 gap-2 border-t border-white/[0.08] pt-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="min-w-0">
          <div className="mono-label truncate text-[9.5px] text-[#71717A] sm:text-[10px]">
            {metric.label}
          </div>
          <div className="mt-0.5 truncate font-mono text-[10.5px] font-medium text-[#F4F4F5] sm:text-[11px]">
            {metric.value}
          </div>
        </div>
      ))}
    </div>
  </button>
);

const Projects = () => {
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const handleOpenDossier = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const found = projects.find((p) => p.slug === customEvent.detail);
      if (found) {
        setActive(found);
        setOpen(true);
      }
    };
    window.addEventListener("lixxon:open-dossier", handleOpenDossier);
    return () => window.removeEventListener("lixxon:open-dossier", handleOpenDossier);
  }, []);

  const inspect = (project: Project) => {
    setActive(project);
    setOpen(true);
  };

  return (
    <section
      id="systems"
      className="section-anchor overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="container">
        <div className="mb-10 grid gap-4 sm:mb-12 md:grid-cols-[1fr_0.75fr] md:items-end">
          <div>
            <div className="mono-label mb-3 text-[#71717A]">Selected Systems</div>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Architecture &amp; production builds.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#A1A1AA]">
            Production platforms, settlement engines, internal control planes, and security automation tools. Open any system to inspect its 3-tab technical dossier.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: reduced ? 0 : 0.2,
                delay: reduced ? 0 : index * 0.04,
                ease: "easeOut",
              }}
              className="card-hover flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]"
            >
              <BlueprintHeader
                nodes={project.blueprintNodes}
                metrics={project.blueprintMetrics}
                badge={project.badge}
                onInspect={() => inspect(project)}
                title={project.title}
              />

              <div className="flex flex-1 flex-col p-4 sm:p-6">
                <div className="mono-label mb-2 text-[#71717A]">
                  Role · <span className="text-[#A1A1AA]">{project.role}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-[1.35rem]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">{project.summary}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#F4F4F5]/80">
                  {project.keySpecs.map((spec, idx) => (
                    <span key={spec} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#71717A]">
                          ·
                        </span>
                      )}
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/[0.08] bg-[#141418] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => inspect(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 text-xs font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white"
                  >
                    Inspect Breakdown
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#09090B] px-3.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.2]"
                  >
                    <Github size={13} aria-hidden="true" />
                    GitHub Repo
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#09090B] px-3.5 text-xs font-medium text-[#60A5FA] transition-colors duration-150 hover:border-white/[0.2] hover:text-[#F4F4F5]"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      Live Site
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("lixxon:select-track", { detail: project.matchedTrack }),
                      )
                    }
                    className="inline-flex min-h-[40px] items-center gap-1 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-150 hover:text-[#60A5FA] sm:ml-auto"
                  >
                    Request Live Walkthrough
                    <ArrowRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectDialog project={active} open={open} onOpenChange={setOpen} />
    </section>
  );
};

export default Projects;
