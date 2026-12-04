// =============================================================================
// Lixxon Tech: Centralized Studio Content & Case Study Specifications
// Edit copy, project dossiers, pricing tracks, guarantees, and links here.
// =============================================================================

export const site = {
  brand: "Lixxon Tech",
  monogram: "LT",
  owner: "Olatoyosi Ridwan",
  role: "Principal Systems Engineer",
  tagline:
    "Lixxon Tech helps founders and growing teams replace fragile MVPs and manual spreadsheet workflows with fast, security-hardened software built on Python, Django, React, TypeScript, and PostgreSQL.",
  email: "lixxontech@gmail.com",
  whatsapp:
    "https://wa.me/2349040057383?text=Hi%20Lixxon%20Tech%2C%20I%27d%20like%20to%20scope%20an%20engineering%20build.",
  github: "https://github.com/Lixxontech001",
  githubHandle: "Lixxontech001",
  linkedin: "https://www.linkedin.com/in/olatoyosi-ridwan",
  cv: "/cv.pdf",
  portraitUrl: "/portrait.jpg",
  lixxonStudioUrl: "https://www.lixxonstudio.online",
  location: "Lagos / Remote (WAT)",
  availability: "AVAILABLE FOR Q1/Q2 ENGINEERING BUILDS · LAGOS / REMOTE (WAT)",
  timezoneNote:
    "WAT (GMT+1) schedule with full UK/EU overlap and US East Coast mornings. Written technical responses within 24 hours.",
  copyrightYear: "2026",
} as const;

export const heroData = {
  typedPhrases: ["resilient", "high-throughput", "production", "automated"] as const,
  subheadline:
    "Lixxon Tech helps founders and growing teams replace fragile MVPs and manual spreadsheet workflows with fast, security-hardened software built on Python, Django, React, TypeScript, and PostgreSQL.",
  metrics: [
    { label: "< 50ms p95", value: "API & database response targets" },
    { label: "100% Ownership", value: "Clean Git history & IP from day one" },
    { label: "24h Turnaround", value: "Written architecture & milestone scope" },
  ],
} as const;

export const architectureComparison = {
  fragile: {
    label: "Fragile MVP / Spreadsheet Ops",
    badge: "HIGH OPERATIONAL RISK",
    rows: [
      {
        area: "Request & Checkout Flow",
        detail: "Blocking sync calls + duplicate charge risk",
      },
      {
        area: "Access & Data Control",
        detail: "UI-hidden admin buttons + shared spreadsheets",
      },
      {
        area: "Deployment & Visibility",
        detail: "Manual FTP/SSH edits + blind failures",
      },
    ],
  },
  standard: {
    label: "Lixxon Production Standard",
    badge: "PRODUCTION HARDENED",
    rows: [
      {
        area: "Request & Checkout Flow",
        detail: "Idempotent keys + Redis/Celery async workers",
      },
      {
        area: "Access & Data Control",
        detail: "Server-side RBAC + tenant-scoped Postgres + audit logs",
      },
      {
        area: "Deployment & Visibility",
        detail: "Docker CI/CD + structured telemetry + p95 < 50ms",
      },
    ],
  },
} as const;

export type BlueprintNode = {
  id: string;
  label: string;
  sublabel: string;
};

export type Project = {
  slug: string;
  title: string;
  badge: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  keySpecs: string[];
  problem: string;
  architecture: string;
  flowSteps: string[];
  blueprintNodes: BlueprintNode[];
  blueprintMetrics: { label: string; value: string }[];
  decisions: string[];
  reliability: string[];
  tradeoff: {
    decision: string;
    alternative: string;
    rationale: string;
  };
  tech: string[];
  matchedTrack: string;
  repoUrl: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "lixxon-studio",
    title: "Lixxon Studio · Editorial & B2B Monograph Platform",
    badge: "Live Platform · 2026",
    category: "Editorial & B2B Platform",
    year: "2026",
    role: "Sole Architect & Engineer",
    summary:
      "Full-stack Next.js, TypeScript, and Supabase (PostgreSQL) platform powering structured long-form clinical monographs, an interactive INCI pharmacopeia glossary, regimen builder, authenticated reader profiles, and a B2B partnership portal.",
    keySpecs: [
      "Interactive INCI pharmacopeia glossary",
      "Authenticated regimen builder",
      "Supabase PostgreSQL + RLS",
      "B2B partnership & media kit portal",
    ],
    problem:
      "Technical editorial publications often ship as slow, plugin-heavy CMS sites that break under structured glossary cross-referencing, lack authenticated reader state, and bury B2B partner workflows.",
    architecture:
      "Next.js App Router and strict TypeScript serve edge-rendered clinical monographs paired with Supabase (PostgreSQL + Row-Level Security) for saved reader profiles, regimen builders, and gated B2B partnership inquiries.",
    flowSteps: [
      "Reader routes resolve edge-cached monograph pages alongside structured INCI pharmacopeia glossary references.",
      "Supabase Auth issues scoped JWT sessions for reader profiles and interactive regimen builders.",
      "PostgreSQL Row-Level Security enforces per-user ownership on saved regimens and profile state at the database layer.",
      "B2B partners access structured media-kit specifications and submit partnership briefs cleanly.",
    ],
    blueprintNodes: [
      { id: "edge", label: "Next.js Edge", sublabel: "App Router · TS" },
      { id: "glossary", label: "Monograph Engine", sublabel: "INCI · Regimens" },
      { id: "supabase", label: "Supabase DB", sublabel: "Postgres · RLS" },
      { id: "partner", label: "B2B Portal", sublabel: "Auth · Media Kit" },
    ],
    blueprintMetrics: [
      { label: "STACK", value: "Next.js + TS" },
      { label: "DATA LAYER", value: "Supabase RLS" },
      { label: "DELIVERY", value: "Edge Cached" },
    ],
    decisions: [
      "Enforce PostgreSQL Row-Level Security policies directly on reader profile and regimen builder tables.",
      "Cross-link structured INCI pharmacopeia entries cleanly with monograph citations using strict TypeScript schemas.",
      "Separate public editorial edge rendering from authenticated reader mutations to keep monograph TTFB consistently fast.",
      "Build a dedicated B2B partnership portal directly into the primary domain architecture.",
    ],
    reliability: [
      "Database-enforced Row-Level Security isolating every authenticated reader session",
      "Strict TypeScript domain models preventing malformed monograph or glossary builds",
      "Automated CI/CD deployment pipeline with instant edge rollback on Vercel",
      "Rate-guarded partnership intake endpoints and clean input validation boundaries",
    ],
    tradeoff: {
      decision: "Next.js App Router + Supabase PostgreSQL RLS over a legacy monolithic CMS",
      alternative: "WordPress with third-party membership plugins and custom PHP shortcodes",
      rationale:
        "Plugin-heavy CMS stacks turn interactive tools like regimen builders and structured glossaries into fragile maintenance liabilities. Combining Next.js with PostgreSQL RLS delivers clean relational integrity and fast edge delivery in one typed codebase.",
    },
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    matchedTrack: "High-Performance Web Portals & Technical Sites",
    repoUrl: site.github,
    liveUrl: "https://www.lixxonstudio.online",
  },
  {
    slug: "payment-reconciliation-engine",
    title: "Idempotent Payment & Webhook Reconciliation Engine",
    badge: "Backend & Settlement System · 2026",
    category: "Payments & Reliability",
    year: "2026",
    role: "Lead Backend Systems Engineer",
    summary:
      "Django, PostgreSQL, Redis, and Celery settlement engine designed to eliminate duplicate charges and silent webhook drops during payment gateway outages via idempotency keys, HMAC verification, and FOR UPDATE SKIP LOCKED backoff sweeps.",
    keySpecs: [
      "Idempotency key enforcement",
      "HMAC webhook verification",
      "FOR UPDATE SKIP LOCKED sweeps",
      "Automated ledger reconciliation",
    ],
    problem:
      "Payment gateways frequently retry webhooks out of order or time out during peak traffic. Without transactional idempotency and lock-safe recovery sweeps, systems suffer duplicate charges, stuck checkouts, and ledger drift.",
    architecture:
      "Django REST API validates incoming checkout intents and enforces unique idempotency keys in PostgreSQL. Signed webhooks pass HMAC checks before writing state transitions, while Celery workers run FOR UPDATE SKIP LOCKED sweeps to reconcile missed events safely.",
    flowSteps: [
      "Checkout API requires an explicit client idempotency key persisted atomically in PostgreSQL before calling the gateway.",
      "Incoming provider webhooks undergo constant-time HMAC-SHA256 verification and replay deduplication.",
      "Background reconciliation workers lock unresolved intents using FOR UPDATE SKIP LOCKED so parallel workers never double-process.",
      "Exponential backoff sweeps resolve transient 502/504 gateway failures and finalize immutable ledger journal rows.",
    ],
    blueprintNodes: [
      { id: "checkout", label: "Checkout API", sublabel: "Django DRF" },
      { id: "hmac", label: "Webhook Guard", sublabel: "HMAC · Idempotent" },
      { id: "postgres", label: "Ledger DB", sublabel: "SKIP LOCKED" },
      { id: "sweep", label: "Backoff Sweep", sublabel: "Celery · Redis" },
    ],
    blueprintMetrics: [
      { label: "CONCURRENCY", value: "SKIP LOCKED" },
      { label: "SECURITY", value: "HMAC-SHA256" },
      { label: "RECOVERY", value: "Backoff Sweep" },
    ],
    decisions: [
      "Store idempotency keys with composite tenant uniqueness constraints inside PostgreSQL.",
      "Use SELECT FOR UPDATE SKIP LOCKED in reconciliation sweeps so multiple Celery workers scale horizontally without lock contention.",
      "Separate external gateway HTTP calls from database transaction locks to prevent connection pool exhaustion.",
      "Persist raw verified webhook payloads in an append-only audit log prior to state-machine transition.",
    ],
    reliability: [
      "Zero duplicate charges or double settlements under concurrent retries and webhook replays",
      "Constant-time cryptographic signature validation rejecting spoofed provider callbacks",
      "Transaction-bounded ledger entries guaranteeing debit and credit totals reconcile cleanly",
      "Automated dead-letter queue alerts when backoff retries exhaust thresholds",
    ],
    tradeoff: {
      decision: "PostgreSQL FOR UPDATE SKIP LOCKED backoff sweeps over an external distributed lock service",
      alternative: "Operating a separate etcd or ZooKeeper cluster alongside Redis locks",
      rationale:
        "Redis advisory locks can expire mid-flight under GC pauses or network splits. Using PostgreSQL SKIP LOCKED ties row ownership directly to the ACID transaction committing the ledger balance, eliminating split-brain settlement bugs.",
    },
    tech: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery"],
    matchedTrack: "Backend Infrastructure, APIs & Integrations",
    repoUrl: site.github,
  },
  {
    slug: "rbac-operations-control-plane",
    title: "Multi-Tenant Internal Operations & RBAC Control Plane",
    badge: "Internal Operations Platform · 2026",
    category: "Internal Tools & RBAC",
    year: "2026",
    role: "Full-Stack Systems Architect",
    summary:
      "React, TypeScript, Django DRF, and PostgreSQL operational portal replacing disconnected spreadsheets with server-enforced role permissions, tenant-isolated queries, automated PDF/CSV exports, and immutable audit trails.",
    keySpecs: [
      "Server-side RBAC policies",
      "Tenant-isolated Postgres queries",
      "Automated PDF & CSV exports",
      "Immutable actor audit logs",
    ],
    problem:
      "Growing operations teams outgrow shared spreadsheets quickly: sensitive columns leak across departments, manual copy-paste breaks reporting integrity, and nobody can audit who changed critical financial or customer records.",
    architecture:
      "A strictly typed React and TypeScript operations console backed by Django REST Framework and PostgreSQL. Every queryset filters through tenant and role policy classes, while every state change records an immutable actor diff and feeds automated PDF/CSV exports.",
    flowSteps: [
      "Operator requests authenticate via scoped sessions mapped to server-side role and tenant permission matrices.",
      "Custom Django manager and viewset policies enforce tenant isolation on every database query.",
      "Every create, approval, and override commits atomically alongside an append-only audit log entry.",
      "Scheduled and on-demand export workers compile verified operational PDFs and CSVs directly from normalized views.",
    ],
    blueprintNodes: [
      { id: "console", label: "Ops Console", sublabel: "React · TS" },
      { id: "rbac", label: "RBAC Gateway", sublabel: "Django DRF" },
      { id: "tenant", label: "Tenant DB", sublabel: "Scoped Postgres" },
      { id: "audit", label: "Audit & Exports", sublabel: "PDF · CSV · Logs" },
    ],
    blueprintMetrics: [
      { label: "ISOLATION", value: "Tenant Scoped" },
      { label: "ACCESS", value: "Server RBAC" },
      { label: "REPORTING", value: "PDF / CSV" },
    ],
    decisions: [
      "Enforce permissions inside Django service and serializer layers rather than relying on frontend UI hiding.",
      "Apply mandatory tenant scoping at the ORM manager boundary to prevent cross-tenant data leaks.",
      "Prohibit UPDATE and DELETE operations on audit trail records at both model and database privilege levels.",
      "Offload multi-thousand-row CSV/PDF exports to async workers with pre-signed download expiry.",
    ],
    reliability: [
      "Zero cross-tenant data exposure enforced via automated pytest permission matrices",
      "Immutable audit trails capturing actor, IP metadata, timestamp, and before/after diffs",
      "Rate-limited export endpoints preventing memory spikes on large reporting ranges",
      "Parameterized queries and strict input validation across every operational form",
    ],
    tradeoff: {
      decision: "Shared PostgreSQL schema with strict tenant-scoped policies over separate databases per client",
      alternative: "Spinning up isolated database instances or schemas for each mid-sized operational tenant",
      rationale:
        "Separate schemas multiply migration complexity and connection pooling overhead. Enforcing tenant_id scoping at the ORM policy layer with composite indexes keeps schema migrations single-pass while maintaining strict isolation.",
    },
    tech: ["React", "TypeScript", "Django", "DRF", "PostgreSQL", "Docker"],
    matchedTrack: "Internal Tools, Ops Dashboards & Workflow Automation",
    repoUrl: site.github,
  },
  {
    slug: "api-security-auditor",
    title: "Automated API Security & Reconnaissance Auditor",
    badge: "Security Automation Tool · 2026",
    category: "Security & Diagnostics",
    year: "2026",
    role: "Security & Systems Engineer",
    summary:
      "Python and Linux security automation toolkit performing continuous surface-area inventory, broken object-level authorization (BOLA) probes, rate-limit verification, and prioritized engineering remediation reports.",
    keySpecs: [
      "Continuous endpoint inventory",
      "Automated BOLA authorization checks",
      "Rate-limit stress verification",
      "Prioritized remediation reports",
    ],
    problem:
      "Fast-moving engineering teams routinely ship undocumented API endpoints, forget object-level ownership checks on ID routes, or deploy without verified rate limits, exposing user records before anyone notices.",
    architecture:
      "A modular Python CLI and automation runner executed in isolated Linux containers. It parses OpenAPI specs and live traffic fixtures, executes authenticated cross-account BOLA probes, tests burst rate-limit enforcement, and outputs structured JSON/Markdown remediation dossiers.",
    flowSteps: [
      "Discovery stage parses OpenAPI definitions and route maps to build a live surface-area inventory.",
      "Authorization engine replays object IDs across low-privilege and cross-tenant tokens to surface BOLA flaws.",
      "Rate-limit verifier sends controlled burst concurrency probes against auth, export, and webhook endpoints.",
      "Scoring module ranks findings by exploitability and generates concrete code-level remediation patches.",
    ],
    blueprintNodes: [
      { id: "inv", label: "Surface Map", sublabel: "OpenAPI · Routes" },
      { id: "bola", label: "BOLA Prober", sublabel: "Cross-Tenant Auth" },
      { id: "rate", label: "Rate Verifier", sublabel: "Burst Thresholds" },
      { id: "report", label: "Remediation", sublabel: "JSON · Priority" },
    ],
    blueprintMetrics: [
      { label: "COVERAGE", value: "BOLA + Rate" },
      { label: "RUNTIME", value: "Python · Linux" },
      { label: "OUTPUT", value: "Remediation Spec" },
    ],
    decisions: [
      "Require dual explicit test-account tokens so BOLA checks run safely against staging environments.",
      "Verify HTTP 429 behavior and Retry-After headers rather than simply counting failed responses.",
      "Map every discovered flaw directly to framework-level fixes (Django DRF object permissions, Nginx/Redis limits).",
      "Package probes into deterministic CI-friendly exit codes so regressions block production deploys.",
    ],
    reliability: [
      "Safe non-destructive staging probes with configurable request-rate ceilings",
      "Zero plaintext credential storage in reports via automatic token redaction",
      "Deterministic JSON outputs suitable for GitHub Actions security gates",
      "Clear reproduction cURL traces attached to every high-severity finding",
    ],
    tradeoff: {
      decision: "Spec-driven Python probe suite tailored to business logic over noisy generic vulnerability scanners",
      alternative: "Running generic black-box DAST crawlers that flood logs and miss authenticated BOLA bugs",
      rationale:
        "Generic scanners catch basic headers but miss broken object-level authorization across tenant accounts. Feeding two authenticated test identities into a focused Python runner uncovers real access-control gaps fast with minimal false positives.",
    },
    tech: ["Python", "Linux", "Security Automation", "OpenAPI", "Docker", "GitHub Actions"],
    matchedTrack: "Performance Audits, Legacy Refactoring & Cloud Deployment",
    repoUrl: site.github,
  },
];

export const engineeringStandards = [
  {
    number: "01",
    title: "Schema-First Backend Architecture",
    description:
      "Every system starts with normalized PostgreSQL data models, strict API contracts, and clean migration histories so new features scale without rewriting the foundation.",
  },
  {
    number: "02",
    title: "Security by Default",
    description:
      "Grounded in formal Cybersecurity training at LAUTECH. Server-side RBAC, parameterized queries, HMAC webhook verification, secret isolation, and audit logs ship from commit one.",
  },
  {
    number: "03",
    title: "End-to-End Ownership",
    description:
      "One senior-minded engineering partner across Postgres schemas, Django APIs, Celery queues, React/TypeScript interfaces, Docker, and CI/CD with zero handoff friction.",
  },
  {
    number: "04",
    title: "Measurable Business Outcomes",
    description:
      "Every technical choice targets real business leverage: eliminating duplicate charges, cutting manual spreadsheet hours, stabilizing slow queries, and ensuring your team owns clean code.",
  },
] as const;

export const technicalStack = [
  {
    label: "Backend & Data",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Celery",
      "WebSockets",
    ],
  },
  {
    label: "Frontend & Interfaces",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    label: "Infrastructure & Tooling",
    items: [
      "Docker",
      "GitHub Actions",
      "AWS",
      "Vercel",
      "Linux",
      "Sentry",
      "Stripe / Flutterwave APIs",
    ],
  },
] as const;

export type Service = {
  title: string;
  idealFit: string;
  timeline: string;
  outcome: string;
  description: string;
  deliverables: string[];
  starting: string;
};

export const services: Service[] = [
  {
    title: "Custom Web Applications & SaaS Platforms",
    idealFit: "Founders launching revenue-ready SaaS or replacing fragile MVPs",
    timeline: "4 to 8 weeks",
    outcome: "Production platform built to handle paying tenants, billing, and growth without a rewrite.",
    description:
      "Multi-tenant web products architected end to end on Django/DRF, PostgreSQL, React, and TypeScript.",
    deliverables: [
      "Normalized PostgreSQL schema & RBAC auth",
      "Idempotent billing & subscriptions (Stripe / Flutterwave)",
      "Celery + Redis background job pipelines",
      "Dockerized staging & zero-downtime production deploy",
    ],
    starting: "$2,500",
  },
  {
    title: "Internal Tools, Ops Dashboards & Workflow Automation",
    idealFit: "Operations leaders replacing spreadsheets and manual approvals",
    timeline: "2 to 4 weeks",
    outcome: "Eliminate manual data reconciliation hours and prevent cross-team permission leaks.",
    description:
      "Custom internal control planes, live telemetry dashboards, and automated reporting portals tailored to your workflows.",
    deliverables: [
      "Server-side role permissions & tenant isolation",
      "Real-time WebSocket status updates",
      "Automated PDF & CSV operational exports",
      "Immutable audit logs & third-party API sync",
    ],
    starting: "$1,500",
  },
  {
    title: "Backend Infrastructure, APIs & Integrations",
    idealFit: "Teams needing reliable checkouts, webhooks, or partner APIs",
    timeline: "2 to 3 weeks",
    outcome: "Zero silent webhook drops, zero duplicate charges, and predictable partner integrations.",
    description:
      "Hardened REST APIs, webhook reconciliation pipelines, and payment infrastructure documented with OpenAPI.",
    deliverables: [
      "OAuth2 / JWT auth & scoped API keys",
      "Idempotent webhooks with HMAC & backoff retries",
      "Rate limiting & Celery/Redis async queues",
      "Automated pytest integration suite",
    ],
    starting: "$1,200",
  },
  {
    title: "Performance Audits, Legacy Refactoring & Cloud Deployment",
    idealFit: "Teams fighting slow endpoints, 500 errors, or high cloud bills",
    timeline: "1 to 3 weeks",
    outcome: "Faster p95 latency, stabilized deployments, and lower infrastructure waste.",
    description:
      "Targeted rescue of slow Django/Python or React codebases, N+1 query elimination, security hardening, and CI/CD.",
    deliverables: [
      "Database indexing, N+1 & BOLA security audit",
      "Docker containerization + GitHub Actions CI/CD",
      "Sentry observability & structured logging",
      "Prioritized remediation & deployment runbook",
    ],
    starting: "$1,000",
  },
  {
    title: "High-Performance Web Portals & Technical Sites",
    idealFit: "B2B studios and technical brands needing authority and speed",
    timeline: "1 to 2 weeks",
    outcome: "Instant page loads, high search visibility, and structured conversion pathways.",
    description:
      "Editorial platforms, B2B media/documentation portals, and fast marketing interfaces on Next.js/React.",
    deliverables: [
      "Next.js / React + TypeScript architecture",
      "Structured SEO, Open Graph & JSON-LD metadata",
      "Clean content schema or headless CMS integration",
      "95+ Lighthouse performance verification",
    ],
    starting: "$700",
  },
];

export const guarantees = [
  {
    number: "01",
    title: "100% Code & IP Ownership",
    description: "Every commit pushed directly to your GitHub organization from day one.",
  },
  {
    number: "02",
    title: "Milestone-Verified Billing",
    description: "Payments tied strictly to tested staging deployments, never vague hours.",
  },
  {
    number: "03",
    title: "Global Timezone Overlap",
    description: "WAT (GMT+1) schedule providing full overlap with UK/EU hours and US East mornings.",
  },
  {
    number: "04",
    title: "30-Day Post-Launch Support",
    description: "Deployment runbooks, architecture handoff, and stabilization included after launch.",
  },
] as const;

export const clientFit = {
  bestFit: [
    "Founders moving from a fragile MVP or spreadsheet ops to reliable production software",
    "CTOs & engineering leads needing focused Django, React, or API bandwidth without agency bloat",
    "Teams requiring strict RBAC permissions, payment webhook safety, and clean Git handover",
  ],
  notFit: [
    "No-code drag-and-drop template tweaks or unverified $200 throwaway clones",
    "Projects without a clear owner to review weekly staging milestones",
    "Teams seeking anonymous shortcuts over documented, maintainable architecture",
  ],
} as const;

export const process = [
  {
    step: "01",
    title: "Discovery & Written Spec",
    description:
      "Within 24 hours of your brief, you receive a concrete architectural scope, fixed milestone schedule, and risk checklist before committing a dollar.",
  },
  {
    step: "02",
    title: "Data Model & API Contracts",
    description:
      "PostgreSQL schemas, RBAC permissions, and endpoint contracts are locked upfront so edge cases stay cheap to resolve.",
  },
  {
    step: "03",
    title: "Bi-Weekly Staging Builds",
    description:
      "Tested slices ship directly to your staging environment twice a week with short video walkthroughs and visible Git commits.",
  },
  {
    step: "04",
    title: "Production Handover + 30 Days",
    description:
      "Clean production deploy, repository ownership transfer, operational runbooks, and 30 days of included post-launch stabilization.",
  },
] as const;

export const aboutContent = {
  heading: "Built by an engineer who cares how systems hold up in production.",
  paragraphs: [
    "I’m Olatoyosi Ridwan, founder and principal engineer at Lixxon Tech, completing my B.Tech in Cybersecurity at Ladoke Akintola University of Technology (LAUTECH). I build the core software businesses depend on daily: multi-tenant web applications, custom internal control planes, idempotent payment APIs, and automated workflows.",
    "My academic grounding in Cybersecurity shapes every architectural decision. Server-side role boundaries, parameterized database queries, webhook signature validation, and immutable audit logs are built into the schema from commit one, never tacked on before launch.",
    "Whether you are replacing an unstable prototype, consolidating manual spreadsheet operations, or stabilizing an existing Python/Django codebase, I work directly with founders and CTOs across UK, European, and US timezones.",
  ],
  specRows: [
    { label: "STUDIO", value: "Lixxon Tech" },
    { label: "PRINCIPAL", value: "Olatoyosi Ridwan" },
    { label: "CORE STACK", value: "Python · Django · React · TS" },
    { label: "CREDENTIALS", value: "B.Tech Cybersecurity, LAUTECH" },
    { label: "TIMEZONE", value: "WAT (GMT+1) · UK/EU/US Overlap" },
    { label: "BOOKINGS", value: "Q1 / Q2 Open", active: true },
  ],
} as const;

export const faqs = [
  {
    q: "How do we start and what happens in the first 24 hours?",
    a: "Submit the 3-step project scoper below with your system track, technical requirements, and timeline. Within 24 hours, you receive a written architectural brief covering data models, milestones, and fixed pricing, plus an optional 25-minute technical call link.",
  },
  {
    q: "How do you structure milestones and payments so there is zero risk?",
    a: "Engagements split into verified milestones tied to live staging deliverables (for example, Schema & Auth, Core Workflows, Launch & Handover). You inspect working code pushed to your repository before each milestone closes.",
  },
  {
    q: "Can you step into an existing Django, React, or AI-generated codebase without a full rewrite?",
    a: "Yes. I routinely audit fragile MVPs and legacy repositories, fix N+1 queries, add missing server-side permission checks, stabilize background queues, and ship features incrementally without forcing unnecessary rewrites.",
  },
  {
    q: "How do you handle security, access control, and sensitive customer data?",
    a: "Access control lives at the API and database policy layers, never solely in frontend code. All credentials remain in isolated environment vaults, mutual NDAs are signed upfront on request, and sensitive actions write append-only audit records.",
  },
  {
    q: "What does communication and progress tracking look like during a build?",
    a: "You get direct repository visibility, twice-weekly staging updates, and concise async written or Loom walkthroughs during overlapping UK/EU hours and US East mornings. Zero silent weeks.",
  },
  {
    q: "What happens after launch if we need updates or ongoing engineering support?",
    a: "Every project includes 30 days of post-launch stabilization support alongside setup runbooks. After that, teams either take over cleanly in-house or stay on a predictable monthly engineering retainer.",
  },
] as const;

export const requirementChips = [
  "Auth & RBAC",
  "Payments & Webhooks",
  "Internal Admin Portal",
  "Async Workers & APIs",
  "Security & Speed Audit",
  "Cloud Deploy & CI/CD",
] as const;

export const timelineOptions = [
  {
    id: "urgent",
    label: "2 to 3 Weeks",
    sprintStructure: "Focused 1-week sprint checkpoints with rapid staging verification",
    milestoneFormat: "50% scoping kickoff / 50% staging acceptance & handover",
  },
  {
    id: "standard",
    label: "4 to 8 Weeks",
    sprintStructure: "Week 1 schema lock followed by bi-weekly staging deployments",
    milestoneFormat: "3 milestone gates (Architecture, Core Build, Launch & Handover)",
  },
  {
    id: "retainer",
    label: "Ongoing Retainer",
    sprintStructure: "Dedicated weekly engineering allocation with async Slack/Linear sync",
    milestoneFormat: "Monthly retainer with weekly staging demos & written summaries",
  },
] as const;

export const budgetRanges = [
  "$700 to $1,200",
  "$1,200 to $2,500",
  "$2,500 to $5,000",
  "$5,000+",
  "Retainer / Need Scoping",
] as const;
