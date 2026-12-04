import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Services = () => {
  const reduced = useReducedMotion();

  const selectTrack = (title: string) => {
    window.dispatchEvent(new CustomEvent("lixxon:select-track", { detail: title }));
  };

  return (
    <section
      id="capabilities"
      className="section-anchor overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="container">
        <div className="mb-10 grid gap-4 sm:mb-12 md:grid-cols-[1fr_0.75fr] md:items-end">
          <div>
            <div className="mono-label mb-3 text-[#71717A]">Capabilities &amp; Pricing</div>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Systems, tools, and infrastructure, engineered end to end.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#A1A1AA]">
            Five transparent engineering tracks with clear timelines, deliverables, and starting investments. Every build begins with a written architectural scope.
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: reduced ? 0 : 0.18,
                delay: reduced ? 0 : index * 0.03,
                ease: "easeOut",
              }}
              className="grid gap-5 py-7 transition-colors duration-150 hover:bg-[#111114]/50 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)_195px] md:gap-8 md:px-4 md:py-8"
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <span className="mono-label mt-1 shrink-0 text-[#71717A]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#F4F4F5] sm:text-xl">
                    {service.title}
                  </h3>
                  <div className="mt-2 font-mono text-[11px] text-[#71717A]">
                    Timeline: <span className="text-[#A1A1AA]">{service.timeline}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-[#71717A]">
                    Ideal fit: <span className="text-[#A1A1AA]">{service.idealFit}</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="max-w-2xl text-sm leading-6 text-[#F4F4F5]/90">
                  {service.outcome}
                </p>
                <p className="mt-1.5 max-w-2xl text-xs leading-5 text-[#A1A1AA]">
                  {service.description}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-5 text-[#F4F4F5]/85"
                    >
                      <Check size={13} className="mt-1 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-row items-center justify-between gap-3 border-t border-white/[0.06] pt-4 md:flex-col md:items-end md:justify-between md:border-t-0 md:pt-0">
                <div className="md:text-right">
                  <div className="mono-label text-[#71717A]">Starting from</div>
                  <div className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                    {service.starting}
                  </div>
                </div>
                <a
                  href="#contact"
                  onClick={() => selectTrack(service.title)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-[#60A5FA] transition-colors duration-150 hover:text-[#F4F4F5] md:min-h-0"
                >
                  Scope this track
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
