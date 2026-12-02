import { motion } from "framer-motion";
import { process } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Process = () => {
  const reduced = useReducedMotion();

  return (
    <section id="process" className="section-anchor border-b border-border py-20 sm:py-24">
      <div className="container">
        <div className="mb-12 max-w-3xl">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Execution process</div>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Predictable engineering, clear checkpoints.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">A shared view of scope, decisions, and progress from the first conversation through handover.</p>
        </div>

        <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, index) => (
            <motion.article key={item.step} initial={reduced ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : index * 0.035 }} className="min-h-[220px] border-b border-r border-border p-5 sm:p-6">
              <div className="mb-10 flex items-center justify-between"><span className="font-mono text-[11px] tracking-wider text-muted-foreground">{item.step}</span><span className="h-px w-8 bg-border" /></div>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
