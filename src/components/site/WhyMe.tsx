import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import {
  architectureComparison,
  engineeringStandards,
  technicalStack,
} from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const WhyMe = () => {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<"fragile" | "standard">("standard");
  const activeComparison = architectureComparison[mode];

  const handleCardPointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="standards"
      className="section-anchor overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="container">
        <div className="mb-10 grid gap-4 sm:mb-12 md:grid-cols-[1fr_0.75fr] md:items-end">
          <div>
            <div className="mono-label mb-3 text-[#71717A]">Architecture Matrix</div>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Built for maintainability, not demo day.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#A1A1AA]">
            Four non-negotiable engineering principles that keep systems reliable under load, auditable in production, and straightforward for your team to own.
          </p>
        </div>

        {/* Interactive Fragile Build vs. Lixxon Standard Architecture Switcher */}
        <div className="mb-8 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]">
          <div className="flex flex-col gap-3 border-b border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <div className="mono-label text-[#71717A]">Architecture Comparison</div>
              <div className="mt-1 text-sm font-semibold text-[#F4F4F5]">
                Compare prototype fragility against production infrastructure
              </div>
            </div>

            <div
              role="group"
              aria-label="Architecture mode comparison"
              className="grid grid-cols-1 gap-1.5 rounded-md border border-white/[0.08] bg-[#09090B] p-1 sm:inline-flex sm:grid-cols-2"
            >
              <button
                type="button"
                aria-pressed={mode === "fragile"}
                onClick={() => setMode("fragile")}
                className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  mode === "fragile"
                    ? "bg-amber-500/15 text-amber-300"
                    : "text-[#71717A] hover:text-[#F4F4F5]"
                }`}
              >
                <AlertTriangle size={12} aria-hidden="true" />
                Fragile MVP / Spreadsheet Ops
              </button>
              <button
                type="button"
                aria-pressed={mode === "standard"}
                onClick={() => setMode("standard")}
                className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  mode === "standard"
                    ? "bg-[#3B82F6]/15 text-[#60A5FA]"
                    : "text-[#71717A] hover:text-[#F4F4F5]"
                }`}
              >
                <ShieldCheck size={12} aria-hidden="true" />
                Lixxon Production Standard
              </button>
            </div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {activeComparison.rows.map((row) => (
              <div
                key={row.area}
                className="flex flex-col justify-between gap-2 px-4 py-4 sm:grid sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-6 sm:px-6"
              >
                <div className="mono-label text-[#71717A]">{row.area}</div>
                <div className="text-sm font-medium text-[#F4F4F5]">{row.detail}</div>
                <span
                  className={`inline-flex w-fit items-center rounded border px-2 py-0.5 font-mono text-[10px] ${
                    mode === "standard"
                      ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {activeComparison.badge}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2x2 Bento Engineering Matrix with Desktop Spotlight */}
        <div className="grid gap-4 sm:grid-cols-2">
          {engineeringStandards.map((item, index) => (
            <motion.article
              key={item.number}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: reduced ? 0 : 0.2,
                delay: reduced ? 0 : index * 0.04,
                ease: "easeOut",
              }}
              onMouseMove={handleCardPointerMove}
              className="card-hover group relative flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] p-5 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block"
                style={{
                  background:
                    "radial-gradient(280px circle at var(--x, 50%) var(--y, 50%), rgba(59, 130, 246, 0.1), transparent 70%)",
                }}
              />
              <div className="relative">
                <div className="mb-5 flex items-center justify-between sm:mb-6">
                  <span className="mono-label text-[#71717A]">STANDARD {item.number}</span>
                  <span className="h-px w-8 bg-white/[0.1]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Static Technical Stack Table */}
        <div className="mt-12 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] sm:mt-14">
          <div className="flex flex-col gap-1 border-b border-white/[0.08] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <h3 className="text-sm font-semibold tracking-[-0.01em] text-[#F4F4F5]">
              Technical Stack
            </h3>
            <span className="mono-label text-[#71717A]">Production Toolchain</span>
          </div>
          <div className="divide-y divide-white/[0.08]">
            {technicalStack.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-3 px-4 py-4 sm:grid sm:grid-cols-[200px_1fr] sm:items-center sm:gap-6 sm:px-6"
              >
                <div className="mono-label text-[#71717A]">{row.label}</div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-[#141418] px-2.5 py-1 text-xs font-medium text-[#F4F4F5]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
