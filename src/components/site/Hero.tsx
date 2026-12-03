import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { heroData, site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const tabs = ["Topology", "Live Logs", "Queue"] as const;
type PreviewTab = (typeof tabs)[number];

const TypedPhrase = ({ reduced }: { reduced: boolean }) => {
  const phrases: readonly string[] = heroData.typedPhrases;
  const longest = phrases.reduce((a, b) => (a.length > b.length ? a : b), "");

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState<string>(phrases[0]);
  const [phase, setPhase] = useState<"pause" | "deleting" | "typing">("pause");

  useEffect(() => {
    if (reduced) {
      setDisplayed(phrases[0]);
      return;
    }

    const current = phrases[phraseIdx];
    let timeoutId: number;

    if (phase === "pause") {
      timeoutId = window.setTimeout(() => setPhase("deleting"), 2100);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeoutId = window.setTimeout(() => {
          setDisplayed((prev) => prev.slice(0, -1));
        }, 34);
      } else {
        setPhraseIdx((prev) => (prev + 1) % phrases.length);
        setPhase("typing");
      }
    } else {
      if (displayed.length < current.length) {
        timeoutId = window.setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 56);
      } else {
        setPhase("pause");
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, phase, phraseIdx, phrases, reduced]);

  return (
    <span className="inline-grid align-baseline text-[#3B82F6]">
      <span className="invisible col-start-1 row-start-1 select-none whitespace-nowrap" aria-hidden="true">
        {longest}
      </span>
      <span className="typed col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap">
        <span>{reduced ? phrases[0] : displayed}</span>
        {!reduced && (
          <span
            aria-hidden="true"
            className="caret-blink ml-1 inline-block h-[0.82em] w-[2.5px] translate-y-[0.06em] rounded-[1px] bg-[#60A5FA]"
          />
        )}
      </span>
    </span>
  );
};

const topologyNodes = [
  { id: "client", code: "01", title: "Client (React/Next)", meta: "TypeScript · Edge UI", x: 16, y: 20 },
  { id: "gateway", code: "02", title: "API Gateway (DRF/Auth)", meta: "JWT · RBAC · Rate Limit", x: 236, y: 20 },
  { id: "storage", code: "03", title: "Postgres + Redis", meta: "ACID Ledger · Cache", x: 236, y: 122 },
  { id: "workers", code: "04", title: "Celery Workers", meta: "Async · Webhooks · DLQ", x: 16, y: 122 },
];

const TopologyGraph = ({ reduced }: { reduced: boolean }) => (
  <div className="space-y-3" aria-label="System topology diagram">
    <div className="relative overflow-hidden rounded-md border border-white/[0.08] bg-[#141418] p-3">
      <svg
        viewBox="0 0 440 202"
        className="h-auto w-full"
        role="img"
        aria-label="Client (React/Next) to API Gateway (DRF/Auth) to Postgres + Redis and Celery Workers"
      >
        <defs>
          <pattern id="topo-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>
        <rect width="440" height="202" fill="url(#topo-dots)" />

        {/* Static hairline connectors */}
        {/* Client -> API Gateway */}
        <path
          id="edge-client-api"
          d="M 204 52 L 236 52"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.25"
          fill="none"
        />
        {/* API Gateway -> Postgres + Redis */}
        <path
          id="edge-api-db"
          d="M 330 84 L 330 122"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.25"
          fill="none"
        />
        {/* Postgres + Redis -> Celery Workers */}
        <path
          id="edge-db-celery"
          d="M 236 154 L 204 154"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.25"
          fill="none"
        />
        {/* API Gateway -> Celery Workers diagonal/step */}
        <path
          id="edge-api-celery"
          d="M 236 66 L 220 66 L 220 138 L 204 138"
          stroke="rgba(59,130,246,0.28)"
          strokeWidth="1"
          strokeDasharray="3 3"
          fill="none"
        />

        {/* Animated cobalt pulses */}
        {!reduced && (
          <>
            <circle r="2.5" fill="#60A5FA">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 204 52 L 236 52" />
            </circle>
            <circle r="2.5" fill="#60A5FA">
              <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.4s" path="M 330 84 L 330 122" />
            </circle>
            <circle r="2.5" fill="#3B82F6">
              <animateMotion dur="2s" repeatCount="indefinite" begin="0.8s" path="M 236 154 L 204 154" />
            </circle>
            <circle r="2" fill="#10B981">
              <animateMotion
                dur="2.8s"
                repeatCount="indefinite"
                begin="1.1s"
                path="M 236 66 L 220 66 L 220 138 L 204 138"
              />
            </circle>
          </>
        )}

        {/* Nodes */}
        {topologyNodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <rect
              width="188"
              height="64"
              rx="6"
              fill="#09090B"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <circle
              cx="172"
              cy="15"
              r="2.5"
              fill={node.id === "gateway" || node.id === "storage" ? "#10B981" : "#3B82F6"}
            />
            <text
              x="12"
              y="18"
              fill="#71717A"
              fontSize="9"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="0.08em"
            >
              {node.code}
            </text>
            <text
              x="12"
              y="36"
              fill="#F4F4F5"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="'Inter', sans-serif"
            >
              {node.title}
            </text>
            <text
              x="12"
              y="52"
              fill="#A1A1AA"
              fontSize="9.5"
              fontFamily="'JetBrains Mono', monospace"
            >
              {node.meta}
            </text>
          </g>
        ))}
      </svg>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-[#71717A]">
      <span>REQUEST PATH · SYNC + ASYNC</span>
      <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        4/4 NODES HEALTHY
      </span>
    </div>
  </div>
);

const logStream = [
  { ts: "09:41:02", tag: "MIGRATE", msg: "0042_ledger_idempotency_idx applied", status: "OK", tone: "emerald" },
  { ts: "09:41:03", tag: "ASGI", msg: "Daphne/Uvicorn worker=4 listening :8000", status: "READY", tone: "emerald" },
  { ts: "09:41:04", tag: "PG-POOL", msg: "12/20 connections active · 4.2ms avg", status: "HEALTHY", tone: "emerald" },
  { ts: "09:41:05", tag: "CRYPTO", msg: "Webhook HMAC-SHA256 signature verified", status: "VALID", tone: "cobalt" },
  { ts: "09:41:06", tag: "HTTP", msg: "POST /v1/webhooks/billing", status: "200 OK · 42ms", tone: "emerald" },
  { ts: "09:41:07", tag: "CELERY", msg: "TASK sync_ledger [succeeded]", status: "118ms", tone: "emerald" },
  { ts: "09:41:09", tag: "HTTP", msg: "GET /v1/ops/audit-trail?limit=50", status: "200 OK · 29ms", tone: "emerald" },
] as const;

const LiveLogsView = ({ reduced }: { reduced: boolean }) => {
  const [visibleCount, setVisibleCount] = useState(reduced ? logStream.length : 5);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= logStream.length ? 4 : prev + 1));
    }, 1500);
    return () => window.clearInterval(id);
  }, [reduced]);

  const rows = logStream.slice(0, visibleCount);

  return (
    <div className="rounded-md border border-white/[0.08] bg-[#141418] p-3.5" aria-label="Simulated live system logs">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
        <span>STREAM · PROD-EU-WEST</span>
        <span className="inline-flex items-center gap-1.5 text-[#10B981]">
          <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          200 OK
        </span>
      </div>
      <div className="space-y-2 font-mono text-[11px] leading-5">
        {rows.map((row) => (
          <div
            key={`${row.ts}-${row.msg}`}
            className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-baseline gap-2.5"
          >
            <span className="text-[#71717A]">{row.ts}</span>
            <span className="truncate text-[#F4F4F5]/90" title={row.msg}>
              {row.msg}
            </span>
            <span
              className={
                row.tone === "emerald"
                  ? "shrink-0 text-right text-[#10B981]"
                  : "shrink-0 text-right text-[#60A5FA]"
              }
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const queueItems = [
  { task: "sync_ledger", queue: "billing.critical", latency: "118ms", state: "succeeded" },
  { task: "verify_settlement_hook", queue: "webhooks.in", latency: "42ms", state: "succeeded" },
  { task: "dispatch_scheduled_post", queue: "scheduler.beat", latency: "86ms", state: "active" },
  { task: "export_audit_csv", queue: "reports.async", latency: "204ms", state: "queued" },
] as const;

const QueueView = () => (
  <div className="rounded-md border border-white/[0.08] bg-[#141418] p-3.5" aria-label="Celery worker queue monitor">
    <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
      <span>CELERY + REDIS QUEUES</span>
      <span>DLQ PROTECTED</span>
    </div>
    <div className="divide-y divide-white/[0.06]">
      {queueItems.map((item) => (
        <div
          key={item.task}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5 font-mono text-[11px]"
        >
          <div className="min-w-0">
            <div className="truncate text-[#F4F4F5]">{item.task}</div>
            <div className="mt-0.5 truncate text-[10px] text-[#71717A]">{item.queue}</div>
          </div>
          <div className="flex items-center gap-3 text-right">
            <span className="text-[#A1A1AA]">{item.latency}</span>
            <span
              className={
                item.state === "succeeded"
                  ? "inline-flex items-center gap-1 text-[#10B981]"
                  : item.state === "active"
                    ? "text-[#60A5FA]"
                    : "text-[#71717A]"
              }
            >
              {item.state}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TelemetryConsole = ({ reduced }: { reduced: boolean }) => {
  const [activeTab, setActiveTab] = useState<PreviewTab>("Topology");
  const [userSelected, setUserSelected] = useState(false);
  const [latencyTick, setLatencyTick] = useState(48);
  const [sparkBars, setSparkBars] = useState([52, 64, 48, 70, 56, 46, 58, 48]);

  useEffect(() => {
    if (reduced || userSelected) return;
    const id = window.setInterval(() => {
      setActiveTab((prev) => tabs[(tabs.indexOf(prev) + 1) % tabs.length]);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduced, userSelected]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setLatencyTick((prev) => (prev === 48 ? 46 : prev === 46 ? 49 : 48));
      setSparkBars((prev) => {
        const nextVal = 42 + ((prev[prev.length - 1] * 7 + 13) % 34);
        return [...prev.slice(1), nextVal];
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const handleTabSelect = (tab: PreviewTab) => {
    setUserSelected(true);
    setActiveTab(tab);
  };

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] shadow-elevated">
        {/* Console header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/45" />
            </span>
            <span className="truncate font-mono text-[11px] tracking-[0.02em] text-[#A1A1AA]">
              lixxon-core · prod-eu-west
            </span>
          </div>

          <div
            className="flex items-center rounded-md border border-white/[0.08] bg-[#09090B] p-0.5"
            role="tablist"
            aria-label="Architecture telemetry views"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTabSelect(tab)}
                  className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 ${
                    selected
                      ? "bg-[#3B82F6]/15 text-[#60A5FA]"
                      : "text-[#71717A] hover:text-[#F4F4F5]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active telemetry body */}
        <div className="min-h-[272px] p-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
            >
              {activeTab === "Topology" && <TopologyGraph reduced={reduced} />}
              {activeTab === "Live Logs" && <LiveLogsView reduced={reduced} />}
              {activeTab === "Queue" && <QueueView />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Queue & Health Strip */}
        <div className="grid grid-cols-1 border-t border-white/[0.08] bg-[#09090B]/50 sm:grid-cols-3">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3 sm:border-b-0 sm:border-r">
            <div>
              <div className="mono-label text-[#71717A]">P95 Latency</div>
              <div className="mt-1 font-mono text-xs font-medium text-[#F4F4F5]">
                {latencyTick}ms
              </div>
            </div>
            <div className="flex h-6 items-end gap-0.5" aria-hidden="true">
              {sparkBars.map((height, idx) => (
                <span
                  key={idx}
                  style={{ height: `${Math.max(22, height)}%` }}
                  className={`w-1 rounded-[1px] transition-all duration-300 ${
                    idx === sparkBars.length - 1 ? "bg-[#3B82F6]" : "bg-zinc-700"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="border-b border-white/[0.08] px-4 py-3 sm:border-b-0 sm:border-r">
            <div className="mono-label text-[#71717A]">Uptime</div>
            <div className="mt-1 font-mono text-xs font-medium text-[#F4F4F5]">99.98%</div>
          </div>

          <div className="px-4 py-3">
            <div className="mono-label text-[#71717A]">Workers</div>
            <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#F4F4F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              4/4 Healthy
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex justify-end">
        <span className="font-mono text-[11px] tracking-[0.04em] text-[#71717A]">
          interactive architecture preview
        </span>
      </div>
    </div>
  );
};

const Hero = () => {
  const reduced = useReducedMotion();
  const entrance = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: "easeOut" as const },
      };

  return (
    <section id="home" className="section-anchor relative border-b border-white/[0.08]">
      <div
        aria-hidden="true"
        className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_55%,transparent_100%)]"
      />
      <div className="container relative flex min-h-[calc(100svh-4rem)] items-center py-12 sm:py-16 lg:min-h-[min(calc(100svh-4rem),860px)] lg:py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column (7 Cols) */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...entrance}
              className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#111114] px-3.5 py-1.5"
            >
              <span className="status-pulse h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span className="mono-label text-[10.5px] leading-snug text-[#A1A1AA] sm:text-[11px]">
                {site.availability}
              </span>
            </motion.div>

            <motion.h1
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.05 }}
              className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl md:text-[3.5rem] lg:text-[3.75rem] xl:text-[4.25rem]"
            >
              Engineering
              <br />
              <TypedPhrase reduced={reduced} />
              <br />
              web systems &amp; tools.
            </motion.h1>

            <motion.p
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.1 }}
              className="mt-6 max-w-[600px] text-base leading-7 text-[#A1A1AA] sm:text-[17px] sm:leading-7"
            >
              {heroData.subheadline}
            </motion.p>

            <motion.div
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#systems"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Explore Selected Systems
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#141418]"
              >
                Schedule Technical Scoping
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex h-11 items-center gap-2 px-3 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                <Download size={15} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            {/* Bottom Metric Strip */}
            <motion.div
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.2 }}
              className="mt-12 grid grid-cols-1 border-t border-white/[0.08] sm:grid-cols-3"
            >
              {heroData.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-b border-white/[0.08] py-4 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
                >
                  <div className="mono-label text-[#71717A]">{metric.label}</div>
                  <div className="mt-1.5 text-sm font-medium text-[#F4F4F5]">{metric.value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column (5 Cols) */}
          <motion.div
            {...entrance}
            transition={{ ...entrance.transition, delay: reduced ? 0 : 0.12 }}
            className="min-w-0 lg:col-span-5"
          >
            <TelemetryConsole reduced={reduced} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
