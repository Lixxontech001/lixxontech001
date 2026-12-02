import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Check, ChevronRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const phrases = ["resilient", "high throughput", "production ready", "automated"];
const tabs = ["Topology", "Live Logs", "Queue"] as const;
type PreviewTab = (typeof tabs)[number];

const RotatingPhrase = ({ reduced }: { reduced: boolean }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % phrases.length), 3000);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <span className="relative inline-block align-baseline text-primary">
      <span className="invisible" aria-hidden="true">{phrases.reduce((longest, phrase) => phrase.length > longest.length ? phrase : longest)}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
          className="absolute inset-0 whitespace-nowrap"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const topology = [
  { number: "01", title: "Client interface", detail: "React · TypeScript" },
  { number: "02", title: "API and access", detail: "Django REST · Auth" },
  { number: "03", title: "Data and cache", detail: "PostgreSQL · Redis" },
  { number: "04", title: "Background work", detail: "Celery · Workers" },
];

const logRows = [
  { time: "00:01", message: "Migration plan checked", state: "sample" },
  { time: "00:02", message: "ASGI worker configured", state: "sample" },
  { time: "00:03", message: "Database pool health check", state: "sample" },
  { time: "00:04", message: "Webhook signature verified", state: "sample" },
  { time: "00:05", message: "POST /v1/webhooks/billing · 200 · 42 ms", state: "sample" },
  { time: "00:06", message: "TASK sync_ledger · succeeded · 118 ms", state: "sample" },
];

const queueRows = [
  { name: "sync_ledger", queue: "billing", state: "succeeded" },
  { name: "publish_post", queue: "scheduled", state: "retry" },
  { name: "send_receipt", queue: "notifications", state: "waiting" },
];

const ArchitecturePreview = ({ reduced }: { reduced: boolean }) => {
  const [activeTab, setActiveTab] = useState<PreviewTab>("Topology");

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveTab((current) => tabs[(tabs.indexOf(current) + 1) % tabs.length]);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <div className="w-full max-w-[540px] overflow-hidden rounded-md border border-border bg-card">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-border px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/35" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
          </span>
          <span className="truncate font-mono text-[10px] text-muted-foreground">lixxon-core · preview</span>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground sm:inline-flex">
          <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" /> Sample
        </span>
      </div>

      <div className="flex border-b border-border px-3" role="tablist" aria-label="Architecture preview">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`min-h-11 border-b px-3 text-xs transition-colors ${activeTab === tab ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="min-h-[270px] px-4 py-4 sm:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            role="tabpanel"
            initial={reduced ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
            className="h-full"
          >
            {activeTab === "Topology" && (
              <div className="flex h-full flex-col justify-center gap-2.5" aria-label="Conceptual system topology">
                {topology.map((node, index) => (
                  <div key={node.number}>
                    <div className="flex items-center gap-3 rounded-sm border border-border bg-secondary/60 px-3 py-2.5">
                      <span className="font-mono text-[10px] text-muted-foreground">{node.number}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-foreground">{node.title}</div>
                        <div className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">{node.detail}</div>
                      </div>
                      <Check size={14} className="shrink-0 text-emerald-500" aria-hidden="true" />
                    </div>
                    {index < topology.length - 1 && (
                      <div className="ml-5 flex h-2.5 items-center border-l border-border pl-2">
                        {!reduced && <motion.span className="h-1 w-1 rounded-full bg-primary" animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.6, repeat: Infinity, delay: index * 0.15 }} />}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Live Logs" && (
              <div className="space-y-2" aria-label="Illustrative sample logs">
                <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span>Illustrative event stream</span><span>Sample output</span>
                </div>
                {logRows.map((row, index) => (
                  <motion.div key={row.message} initial={reduced ? false : { opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 0.16, delay: reduced ? 0 : index * 0.025 }} className="grid grid-cols-[36px_minmax(0,1fr)_42px] gap-2 font-mono text-[10px] leading-relaxed sm:text-[11px]">
                    <span className="text-muted-foreground/70">{row.time}</span>
                    <span className="break-words text-foreground/80">{row.message}</span>
                    <span className="text-right text-muted-foreground">{row.state}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {activeTab === "Queue" && (
              <div className="flex h-full flex-col justify-center" aria-label="Illustrative sample job queue">
                <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span>Sample queue</span><span>Retry aware</span>
                </div>
                <div className="grid grid-cols-[1fr_auto] border-y border-border font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span className="py-2">Job and queue</span><span className="py-2">State</span>
                </div>
                {queueRows.map((row) => (
                  <div key={row.name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border/70 py-3 font-mono text-[10px]">
                    <span className="min-w-0"><span className="block truncate text-foreground">{row.name}</span><span className="mt-0.5 block truncate text-muted-foreground">{row.queue}</span></span>
                    <span className={row.state === "succeeded" ? "text-emerald-500" : "text-muted-foreground"}>{row.state}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 border-t border-border">
        {[
          { label: "Latency target", value: "< 150 ms" },
          { label: "Availability goal", value: "99.9%" },
          { label: "Worker pool", value: "By workload" },
        ].map((item) => (
          <div key={item.label} className="min-w-0 border-r border-border px-3 py-3 last:border-r-0 sm:px-4">
            <div className="truncate font-mono text-[8px] uppercase tracking-wider text-muted-foreground sm:text-[9px]">{item.label}</div>
            <div className="mt-1 truncate font-mono text-[10px] text-foreground sm:text-[11px]">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  const reduced = useReducedMotion();
  const entrance = reduced ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease: "easeOut" as const } };

  return (
    <section id="home" className="section-anchor relative border-b border-border">
      <div aria-hidden="true" className="grid-pattern pointer-events-none absolute inset-0 opacity-80" />
      <div className="container relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <motion.div {...entrance} className="mb-8 inline-flex max-w-full items-center gap-2.5 rounded-sm border border-border bg-background/70 px-3 py-2">
            <span className="status-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground sm:text-[10px]">{site.availability} · Lagos · Remote</span>
          </motion.div>

          <motion.h1 {...entrance} transition={{ ...entrance.transition, delay: reduced ? 0 : 0.06 }} className="max-w-[740px] font-display text-5xl font-semibold leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
            Engineering<br />
            <RotatingPhrase reduced={reduced} /><br />
            web systems and tools.
          </motion.h1>

          <motion.p {...entrance} transition={{ ...entrance.transition, delay: reduced ? 0 : 0.12 }} className="mt-7 max-w-[620px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            I’m <span className="text-foreground">Olatoyosi Ridwan</span>, a Django and React developer completing a B.Tech in Cybersecurity at LAUTECH. I build backends, APIs, internal tools, and interfaces with reliability considered from the data model onward.
          </motion.p>

          <motion.div {...entrance} transition={{ ...entrance.transition, delay: reduced ? 0 : 0.18 }} className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="default"><a href="#systems">Explore selected systems <ArrowRight size={16} /></a></Button>
            <Button asChild size="lg" variant="outline"><a href="#contact"><Mail size={15} /> Schedule a project conversation</a></Button>
            <a href={site.cv} download className="inline-flex min-h-11 items-center gap-2 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><Download size={15} /> Download CV</a>
          </motion.div>

          <motion.div {...entrance} transition={{ ...entrance.transition, delay: reduced ? 0 : 0.24 }} className="mt-12 grid grid-cols-1 border-t border-border sm:grid-cols-3">
            {[
              { label: "Core architecture", value: "Python · Django · TypeScript" },
              { label: "Delivery scope", value: "Tools · APIs · Full stack" },
              { label: "Security foundation", value: "B.Tech Cybersecurity · LAUTECH" },
            ].map((item) => (
              <div key={item.label} className="border-b border-border py-4 sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0">
                <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{item.label}</div>
                <div className="mt-2 text-sm leading-5 text-foreground">{item.value}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div {...entrance} transition={{ ...entrance.transition, delay: reduced ? 0 : 0.12 }} className="relative min-w-0">
          <ArchitecturePreview reduced={reduced} />
          <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><ChevronRight size={12} /> Interactive architecture preview</span>
            <span>Illustrative, not production telemetry</span>
          </div>
          <a href="#standards" className="mt-8 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground lg:hidden">
            See engineering standards <ArrowDownRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
