import { motion } from "framer-motion";
import { engineeringStandards, technicalStack } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const WhyMe = () => {
  const reduced = useReducedMotion();

  return (
    <section id="standards" className="section-anchor border-b border-border py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Engineering standards</div>
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Built for maintainability, not demo day.</h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">A small set of practices keeps each build understandable, reviewable, and ready for its next change.</p>
        </div>

        <div className="grid border-l border-t border-border sm:grid-cols-2">
          {engineeringStandards.map((item, index) => (
            <motion.article
              key={item.number}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: reduced ? 0 : 0.22, delay: reduced ? 0 : index * 0.035, ease: "easeOut" }}
              className="min-h-[190px] border-b border-r border-border p-6 sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-muted-foreground">{item.number}</span>
                <span className="h-px w-9 bg-border" />
              </div>
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{item.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 border-t border-border">
          <div className="flex flex-col gap-2 border-b border-border py-5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-xl font-semibold">Technical stack</h3>
            <p className="text-sm text-muted-foreground">Tools selected to fit the system, not a checklist.</p>
          </div>
          {technicalStack.map((row) => (
            <div key={row.label} className="grid gap-3 border-b border-border py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{row.label}</div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-foreground/85">
                {row.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
