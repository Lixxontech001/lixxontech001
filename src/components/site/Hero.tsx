import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { heroData, site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const tabs = ["Topology", "Live Logs", "Queue"] as const;
type PreviewTab = (typeof tabs)[number];

const AUTO_CYCLE_MS = 4500;
const MANUAL_PAUSE_MS = 12000;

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
      timeoutId = window.setTimeout(() => setPhase("deleting"), 2000);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeoutId = window.setTimeout(() => {
          setDisplayed((prev) => prev.slice(0, -1));
        }, 32);
      } else {
        setPhraseIdx((prev) => (prev + 1) % phrases.length);
        setPhase("typing");
      }
    } else {
      if (displayed.length < current.length) {
        timeoutId = window.setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 54);
      } else {
        setPhase("pause");
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, phase, phraseIdx, phrases, reduced]);

  return (
    <span className="inline-grid min-h-[1.25em] max-w-full align-baseline text-[#3B82F6]">
      <span
        className="invisible col-start-1 row-start-1 select-none whitespace-nowrap"
        aria-hidden="true"
      >
        {longest}
      </span>
      <span className="typed col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap">
        <span>{reduced ? phrases[0] : displayed}</span>
        {!reduced && (
          <span
            aria-hidden="true"
            className="caret-blink ml-1 inline-block h-[0.8em] w-[2.5px] translate-y-[0.06em] rounded-[1px] bg-[#60A5FA]"
          />
        )}
      </span>
    </span>
  );
};

const topologyNodes = [
  { id: "client", code: "01", title: "Client (React/Next)", meta: "TypeScript · Edge UI", x: 18, y: 18 },
  { id: "gateway", code: "02", title: "API Gateway (DRF/Auth)", meta: "JWT · RBAC · Rate Limit", x: 234, y: 18 },
  { id: "storage", code: "03", title: "Postgres + Redis", meta: "ACID Ledger · Cache", x: 234, y: 124 },
  { id: "workers", code: "04", title: "Celery Workers", meta: "Async · Webhooks · DLQ", x: 18, y: 124 },
];

const TopologyGraph = ({ reduced }: { reduced: boolean }) => (
  <div className="flex h-full flex-col justify-between gap-2.5" aria-label="System topology diagram">
    <div className="relative flex flex-1 items-center overflow-hidden rounded-md border border-white/[0.08] bg-[#141418] p-2.5 sm:p-3">
      <svg
        viewBox="0 0 440 210"
        className="h-auto max-h-full w-full"
        role="img"
        aria-label="Client (React/Next) to API Gateway (DRF/Auth) to Postgres + Redis and Celery Workers"
      >
        <defs>
          <pattern id="topo-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>
        <rect width="440" height="210" fill="url(#topo-dots)" />

        {/* Static hairline connectors */}
        <path d="M 206 52 L 234 52" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" fill="none" />
        <path d="M 328 86 L 328 124" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" fill="none" />
        <path d="M 234 158 L 206 158" stroke="rgba(255,255,255,0.16)" strokeWidth="1.25" fill="none" />
        <path
          d="M 234 66 L 220 66 L 220 142 L 206 142"
          stroke="rgba(59,130,246,0.28)"
          strokeWidth="1.15"
          fill="none"
        />

        {/* CSS-driven cobalt pulse strokes (iOS Safari + Android Chrome reliable) */}
        {!reduced && (
          <>
            <path
              d="M 206 52 L 234 52"
              stroke="#60A5FA"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              className="telemetry-flow"
            />
            <path
              d="M 328 86 L 328 124"
              stroke="#60A5FA"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              className="telemetry-flow"
            />
            <path
              d="M 234 158 L 206 158"
              stroke="#3B82F6"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              className="telemetry-flow"
            />
            <path
              d="M 234 66 L 220 66 L 220 142 L 206 142"
              stroke="#10B981"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              className="telemetry-flow-slow"
            />
          </>
        )}

        {topologyNodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <rect
              width="188"
              height="68"
              rx="6"
              fill="#09090B"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <circle
              cx="172"
              cy="16"
              r="3"
              fill={node.id === "gateway" || node.id === "storage" ? "#10B981" : "#3B82F6"}
            />
            <text
              x="12"
              y="19"
              fill="#71717A"
              fontSize="9.5"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="0.08em"
            >
              {node.code}
            </text>
            <text
              x="12"
              y="38"
              fill="#F4F4F5"
              fontSize="12"
              fontWeight="600"
              fontFamily="'Inter', sans-serif"
            >
              {node.title}
            </text>
            <text
              x="12"
              y="55"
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

    <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 font-mono text-[10.5px] text-[#71717A] sm:text-[11px]">
      <span>REQUEST PATH · SYNC + ASYNC</span>
      <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
        <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        4/4 NODES HEALTHY
      </span>
    </div>
  </div>
);

const logStream = [
  { ts: "09:41:02", msg: "migrations 0042_ledger_idx verified", status: "OK", tone: "emerald" },
  { ts: "09:41:03", msg: "daphne/uvicorn workers=4 ready :8000", status: "READY", tone: "emerald" },
  { ts: "09:41:04", msg: "pg.pool 12/20 active · p99 4.2ms", status: "HEALTHY", tone: "emerald" },
  { ts: "09:41:05", msg: "webhook hmac-sha256 signature valid", status: "VERIFIED", tone: "cobalt" },
  { ts: "09:41:06", msg: "POST /v1/webhooks/billing", status: "200 OK · 42ms", tone: "emerald" },
  { ts: "09:41:07", msg: "TASK sync_ledger [succeeded]", status: "118ms", tone: "emerald" },
  { ts: "09:41:09", msg: "GET /v1/ops/audit-trail?limit=50", status: "200 OK · 29ms", tone: "emerald" },
  { ts: "09:41:11", msg: "TASK settle_vendor_payout [succeeded]", status: "94ms", tone: "emerald" },
] as const;

const LiveLogsView = ({ reduced }: { reduced: boolean }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setTick((prev) => (prev + 1) % logStream.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, [reduced]);

  const rows = reduced
    ? logStream.slice(0, 6)
    : Array.from({ length: 6 }, (_, offset) => logStream[(tick + offset) % logStream.length]);

  return (
    <div
      className="flex h-full flex-col justify-between rounded-md border border-white/[0.08] bg-[#141418] p-3 sm:p-3.5"
      aria-label="Simulated live system logs"
    >
      <div className="mb-2 flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A] sm:text-[11px]">
        <span>STREAM · PROD-EU-WEST</span>
        <span className="inline-flex items-center gap-1.5 text-[#10B981]">
          <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          200 OK
        </span>
      </div>
      <div className="flex-1 space-y-2 overflow-hidden font-mono text-[10.5px] leading-5 sm:text-[11px]">
        {rows.map((row) => (
          <div
            key={`${row.ts}-${row.msg}`}
            className="grid grid-cols-[50px_minmax(0,1fr)_auto] items-baseline gap-2"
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
  <div
    className="flex h-full flex-col justify-between rounded-md border border-white/[0.08] bg-[#141418] p-3 sm:p-3.5"
    aria-label="Celery worker queue monitor"
  >
    <div className="mb-1.5 flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A] sm:text-[11px]">
      <span>CELERY + REDIS QUEUES</span>
      <span>DLQ PROTECTED</span>
    </div>
    <div className="flex-1 divide-y divide-white/[0.06] overflow-hidden">
      {queueItems.map((item) => (
        <div
          key={item.task}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 font-mono text-[10.5px] sm:py-2.5 sm:text-[11px]"
        >
          <div className="min-w-0">
            <div className="truncate text-[#F4F4F5]">{item.task}</div>
            <div className="mt-0.5 truncate text-[10px] text-[#71717A]">{item.queue}</div>
          </div>
          <div className="flex items-center gap-2.5 text-right sm:gap-3">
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
  const [pausedUntil, setPausedUntil] = useState<number>(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [latencyTick, setLatencyTick] = useState(48);
  const [sparkBars, setSparkBars] = useState([52, 64, 48, 70, 56, 46, 58, 48]);
  const resumeTimerRef = useRef<number | null>(null);

  const isPaused = pausedUntil > Date.now();

  useEffect(() => {
    if (reduced) return;

    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      setActiveTab((prev) => tabs[(tabs.indexOf(prev) + 1) % tabs.length]);
      setCycleKey((k) => k + 1);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(id);
  }, [pausedUntil, reduced]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setLatencyTick((prev) => (prev === 48 ? 46 : prev === 46 ? 49 : 48));
      setSparkBars((prev) => {
        const nextVal = 40 + ((prev[prev.length - 1] * 7 + 13) % 38);
        return [...prev.slice(1), nextVal];
      });
    }, 1400);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleTabSelect = (tab: PreviewTab) => {
    setActiveTab(tab);
    const resumeAt = Date.now() + MANUAL_PAUSE_MS;
    setPausedUntil(resumeAt);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPausedUntil(0);
      setCycleKey((k) => k + 1);
    }, MANUAL_PAUSE_MS);
  };

  return (
    <div className="w-full min-w-0">
      <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114] shadow-elevated">
        {/* Console header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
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
            className="flex w-full items-center justify-between rounded-md border border-white/[0.08] bg-[#09090B] p-0.5 sm:w-auto sm:justify-start"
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
                  className={`relative flex-1 overflow-hidden rounded-[4px] px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-150 sm:flex-initial sm:py-1 ${
                    selected
                      ? "bg-[#3B82F6]/15 text-[#60A5FA]"
                      : "text-[#71717A] hover:text-[#F4F4F5]"
                  }`}
                >
                  {tab}
                  {selected && !reduced && (
                    <span
                      key={`${tab}-${cycleKey}-${isPaused ? "paused" : "auto"}`}
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#3B82F6] ${
                        isPaused ? "w-full opacity-55" : "tab-progress"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Locked height prevents mobile vertical bounce as tabs cycle */}
        <div className="h-[236px] overflow-hidden p-3 sm:h-[264px] sm:p-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              role="tabpanel"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
              className="h-full"
            >
              {activeTab === "Topology" && <TopologyGraph reduced={reduced} />}
              {activeTab === "Live Logs" && <LiveLogsView reduced={reduced} />}
              {activeTab === "Queue" && <QueueView />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Queue & Health Strip */}
        <div className="grid grid-cols-2 border-t border-white/[0.08] bg-[#09090B]/50 sm:grid-cols-3">
          <div className="col-span-2 flex items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 sm:col-span-1 sm:border-b-0 sm:border-r sm:py-3">
            <div>
              <div className="mono-label text-[#71717A]">P95 Latency</div>
              <div className="mt-0.5 font-mono text-xs font-medium text-[#F4F4F5]">
                {latencyTick}ms
              </div>
            </div>
            <div className="flex h-6 items-end gap-0.5" aria-hidden="true">
              {sparkBars.map((height, idx) => (
                <span
                  key={idx}
                  style={{ height: `${Math.max(22, height)}%` }}
                  className={`w-1 rounded-[1px] transition-[height] duration-300 ${
                    idx === sparkBars.length - 1 ? "bg-[#3B82F6]" : "bg-zinc-700"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="border-r border-white/[0.08] px-4 py-2.5 sm:py-3">
            <div className="mono-label text-[#71717A]">Uptime</div>
            <div className="mt-0.5 font-mono text-xs font-medium text-[#F4F4F5]">99.98%</div>
          </div>

          <div className="px-4 py-2.5 sm:py-3">
            <div className="mono-label text-[#71717A]">Workers</div>
            <div className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#F4F4F5]">
              <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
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
    <section
      id="home"
      className="section-anchor relative overflow-x-clip border-b border-white/[0.08]"
    >
      <div
        aria-hidden="true"
        className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_55%,transparent_100%)]"
      />
      <div className="container relative flex items-center py-10 sm:py-16 lg:min-h-[min(calc(100svh-4rem),860px)] lg:py-20">
        <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column (7 Cols) */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...entrance}
              className="mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#111114] px-3.5 py-1.5 sm:mb-7"
            >
              <span className="status-pulse h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span className="mono-label text-[10px] leading-snug text-[#A1A1AA] sm:text-[11px]">
                {site.availability}
              </span>
            </motion.div>

            <motion.h1
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.05 }}
              className="text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F4F5] min-[390px]:text-4xl sm:text-5xl lg:text-6xl"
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
              className="mt-5 max-w-[600px] text-[15px] leading-7 text-[#A1A1AA] sm:mt-6 sm:text-[17px] sm:leading-7"
            >
              {heroData.subheadline}
            </motion.p>

            <motion.div
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.15 }}
              className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#systems"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] sm:w-auto"
              >
                Explore Selected Systems
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-white/[0.12] bg-[#111114] px-5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-white/[0.24] hover:bg-[#141418] sm:w-auto"
              >
                Schedule Technical Scoping
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] sm:justify-start"
              >
                <Download size={15} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            {/* Bottom Metric Strip */}
            <motion.div
              {...entrance}
              transition={{ ...entrance.transition, delay: reduced ? 0 : 0.2 }}
              className="mt-9 grid grid-cols-1 divide-y divide-white/[0.08] border-t border-white/[0.08] sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {heroData.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-3.5 sm:px-5 sm:py-4 sm:first:pl-0"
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
