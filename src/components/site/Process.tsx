import { motion } from "framer-motion";
import { process } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Process = () => {
  const reduced = useReducedMotion();

  return (
    <section id="process" className="section-anchor border-b border-white/[0.08] py-20 sm:py-24">
      <div className="container">
        <div className="mb-14 grid gap-4 md:grid-cols-[1fr_0.75fr] md:items-end">
          <div>
            <div className="mono-label mb-3 text-[#71717A]">Execution Process</div>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Predictable engineering, zero black boxes.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#A1A1AA]">
            Structured milestones, early schema clarity, and continuous staging verification from discovery call to production handover.
          </p>
        </div>

        {/* Horizontal timeline stepper on desktop, clean vertical stepper on mobile */}
        <div className="relative grid gap-8 lg:grid-cols-4 lg:gap-0">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[15px] hidden h-px bg-white/[0.1] lg:block"
          />

          {process.map((item, index) => (
            <motion.article
              key={item.step}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: reduced ? 0 : 0.2,
                delay: reduced ? 0 : index * 0.04,
                ease: "easeOut",
              }}
              className="relative pl-10 lg:pl-0 lg:pr-8 last:lg:pr-0"
            >
              {/* Mobile vertical hairline connector */}
              {index < process.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-2rem] left-[15px] top-8 w-px bg-white/[0.1] lg:hidden"
                />
              )}

              {/* Step Node Marker */}
              <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#09090B] font-mono text-[11px] font-semibold text-[#F4F4F5] lg:relative lg:mb-6">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    index === 0 ? "bg-[#3B82F6]" : "bg-zinc-400"
                  }`}
                  aria-hidden="true"
                />
                <span className="sr-only">Step {item.step}</span>
              </div>

              <div className="mono-label mb-2 text-[#71717A]">
                {item.step} · {item.title}
              </div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-[#A1A1AA]">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
