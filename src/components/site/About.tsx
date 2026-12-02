import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import portrait from "@/assets/about-portrait.jpg";
import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const About = () => {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="section-anchor border-b border-border bg-card py-20 sm:py-24">
      <div className="container grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <motion.aside initial={reduced ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: reduced ? 0 : 0.25 }} className="max-w-md">
          <div className="overflow-hidden rounded-md border border-border bg-background">
            <div className="aspect-[4/4.5] overflow-hidden">
              <img src={portrait} alt="Olatoyosi Ridwan" width={1024} height={1280} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="border-t border-border p-5">
              <div className="font-display text-xl font-semibold">{site.owner}</div>
              <div className="mt-1 text-sm text-muted-foreground">{site.role}</div>
              <div className="mt-5 space-y-3 border-t border-border pt-4">
                <div className="flex items-start gap-3 text-sm text-muted-foreground"><MapPin size={15} className="mt-0.5 shrink-0" />{site.location}</div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground"><GraduationCap size={15} className="mt-0.5 shrink-0" />B.Tech Cybersecurity student at LAUTECH</div>
              </div>
            </div>
          </div>
        </motion.aside>

        <motion.div initial={reduced ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: reduced ? 0 : 0.25, delay: reduced ? 0 : 0.04 }}>
          <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">About Olatoyosi Ridwan</div>
          <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Built by a developer who cares how systems hold up.</h2>
          <div className="mt-7 max-w-3xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
            <p>I’m Olatoyosi Ridwan, working as Lixxon Tech while completing a B.Tech in Cybersecurity at Ladoke Akintola University of Technology. I focus on Django backends, custom internal tools, APIs, and React interfaces.</p>
            <p>My cybersecurity studies shape how I approach authentication, permission boundaries, input validation, and audit records. These are part of the system design, not last minute additions.</p>
            <p>The projects shown here are portfolio builds and freelance work. I work directly with founders and teams, explain tradeoffs clearly, and keep the code and handover understandable.</p>
          </div>
          <div className="mt-9 grid max-w-2xl grid-cols-2 border-l border-t border-border sm:grid-cols-4">
            {[
              { label: "Backend", value: "Django" },
              { label: "Interface", value: "React" },
              { label: "Study", value: "LAUTECH" },
              { label: "Base", value: "Nigeria" },
            ].map((item) => (
              <div key={item.label} className="border-b border-r border-border p-3 sm:p-4">
                <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{item.label}</div>
                <div className="mt-2 text-sm font-medium text-foreground">{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
