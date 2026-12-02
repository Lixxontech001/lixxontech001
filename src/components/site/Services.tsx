import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Services = () => {
  const reduced = useReducedMotion();

  const selectTrack = (title: string) => {
    window.dispatchEvent(new CustomEvent("lixxon:select-track", { detail: title }));
  };

  return (
    <section id="capabilities" className="section-anchor border-b border-border py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Capabilities</div>
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Systems, tools, and infrastructure engineered end to end.</h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">Five focused tracks. Each engagement starts with a written scope and milestone plan.</p>
        </div>

        <div className="border-t border-border">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : index * 0.035, ease: "easeOut" }}
              className="grid gap-5 border-b border-border py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)_150px] md:gap-8 md:py-8"
            >
              <div className="flex gap-4">
                <span className="mt-1 font-mono text-[10px] tracking-wider text-muted-foreground">0{index + 1}</span>
                <h3 className="font-display text-lg font-semibold leading-snug sm:text-xl">{service.title}</h3>
              </div>
              <div>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{service.description}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-5 text-foreground/80">
                      <Check size={13} className="mt-1 shrink-0 text-muted-foreground" />{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-between gap-3 md:flex-col md:items-end md:justify-start">
                <div className="text-right">
                  <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Starting from</div>
                  <div className="mt-1 font-display text-xl font-semibold">{service.starting}</div>
                </div>
                <a
                  href="#contact"
                  onClick={() => selectTrack(service.title)}
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-xs text-foreground transition-colors hover:text-primary"
                >
                  Scope this track <ArrowUpRight size={14} />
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
