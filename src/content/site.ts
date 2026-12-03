// =============================================================================
// Lixxon Tech: Centralized Portfolio Content & Case Study Specifications
// Edit copy, project specifications, pricing tracks, and links in this file.
// =============================================================================

export const site = {
  brand: "Lixxon Tech",
  monogram: "LT",
  owner: "Olatoyosi Ridwan",
  role: "Full-Stack Systems Engineer",
  tagline:
    "I architect backend infrastructure, custom internal tools, APIs, and React interfaces built for reliability from schema to deployment.",
  email: "lixxontech@gmail.com",
  whatsapp:
    "https://wa.me/2349040057383?text=Hi%20Lixxon%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  github: "https://github.com/Lixxontech001",
  githubHandle: "Lixxontech001",
  linkedin: "https://www.linkedin.com/in/olatoyosi-ridwan",
  cv: "/Olatoyosi_Ridwan_Django_CV.pdf",
  portraitUrl: "/portrait.jpg",
  location: "Lagos → Global Remote",
  availability: "Available for Q1 2027 & Late 2026 Engagements · Lagos → Global Remote",
  timezoneNote:
    "WAT (GMT+1) · Full EU/UK overlap & US morning overlap · Replies within 24 hours.",
  copyrightYear: "2026",
} as const;

export const heroData = {
  typedPhrases: ["resilient", "high-throughput", "production", "automated"] as const,
  subheadline:
    "I’m Olatoyosi Ridwan, a Full-Stack Systems Engineer and Cybersecurity undergrad at LAUTECH. I architect backend infrastructure, custom internal tools, APIs, and React interfaces built for reliability from schema to deployment.",
  metrics: [
    { label: "CORE ARCHITECTURE", value: "Python · Django · TypeScript" },
    { label: "DELIVERY SCOPE", value: "Tools, APIs & Full-Stack" },
    { label: "SECURITY FOUNDATION", value: "B.Tech Cybersecurity, LAUTECH" },
  ],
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
      "Full-stack editorial publishing platform and B2B partnerships portal engineered for structured technical monographs, compliance-ready content workflows, and fast static/edge delivery.",
    keySpecs: [
      "Modular content schema",
      "B2B media kit portal",
      "Automated CI/CD on Vercel",
      "High-retention editorial UX",
    ],
    problem:
      "B2B technical publications and partnership portals often degrade into slow, plugin-heavy CMS templates that hinder structured reading and lack clear commercial media-kit pathways.",
    architecture:
      "A strictly typed React and TypeScript publishing front-end backed by modular monograph schemas, automated SEO metadata generation, and edge-cached deployments via GitHub Actions and Vercel.",
    flowSteps: [
      "Authoring validates structured monograph metadata against strict TypeScript domain contracts at build time.",
      "GitHub Actions runs lint, typecheck, and bundle verification prior to edge deployment on Vercel.",
      "Static assets and pre-generated Open Graph tags serve directly from edge PoPs with zero origin database latency.",
      "B2B partnership inquiries route cleanly through structured media-kit entry points.",
    ],
    blueprintNodes: [
      { id: "edge", label: "Edge CDN", sublabel: "Vercel · Static" },
      { id: "ui", label: "Monograph UI", sublabel: "React · TypeScript" },
      { id: "schema", label: "Content Schema", sublabel: "Structured JSON" },
      { id: "portal", label: "B2B Kit", sublabel: "Partner Workflow" },
    ],
    blueprintMetrics: [
      { label: "DELIVERY", value: "Edge Static" },
      { label: "PIPELINE", value: "GH Actions" },
      { label: "SCHEMA", value: "Typed TS" },
    ],
    decisions: [
      "Model monographs, partnership briefs, and metadata through strongly typed domain schemas.",
      "Isolate editorial layout templates from presentation tokens to keep long-form reading fast and distraction-free.",
      "Pre-generate structured Open Graph, canonical, and JSON-LD metadata per route.",
      "Wire automated lint, build, and preview deployments into GitHub Actions before production promotion.",
    ],
    reliability: [
      "Zero-runtime-bloat static bundle delivered from edge PoPs",
      "Strict TypeScript schema validation at build time prevents broken monograph metadata",
      "Immutable release previews with instant rollback on Vercel",
      "Accessible semantic landmark structure, focus rings, and keyboard navigation",
    ],
    tradeoff: {
      decision: "Compile-time typed content modules over a heavy dynamic headless CMS runtime",
      alternative: "Database-backed WordPress or Strapi instance requiring runtime API caching",
      rationale:
        "Monographs change on an editorial cadence rather than per-second. Moving schema validation to build time eliminated cold-start database queries, cut hosting overhead, and guaranteed instant edge TTFB.",
    },
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vercel", "GitHub Actions"],
    matchedTrack: "High-Performance Web Portals & Technical Sites",
    repoUrl: site.github,
    liveUrl: "https://lixxonstudio.online",
  },
  {
    slug: "commerce-settlement-engine",
    title: "Multi-Vendor Commerce & Settlement Engine",
    badge: "Backend & Marketplace System · 2026",
    category: "Marketplace & Payments",
    year: "2026",
    role: "Full-Stack Systems Engineer",
    summary:
      "Multi-tenant marketplace engine handling vendor inventory isolation, faceted PostgreSQL trigram search, idempotent checkout webhooks, and automated split-payout pipelines.",
    keySpecs: [
      "Atomic order transactions",
      "Celery + Redis async queues",
      "Split payouts (Stripe Connect / Flutterwave)",
      "Audit trail",
    ],
    problem:
      "Multi-vendor marketplaces break down when concurrent checkouts oversell inventory, payment webhooks replay out of order, or vendor ledger balances drift from settlement records.",
    architecture:
      "Django and Django REST Framework enforce strict tenant boundaries and row-level locking during checkout. PostgreSQL trigram indexes power faceted catalog filtering, while Celery and Redis execute idempotent payout reconciliation.",
    flowSteps: [
      "Storefront submits checkout intent to Django REST API under authenticated session & rate guardrails.",
      "PostgreSQL transaction acquires select_for_update inventory locks and writes an immutable order intent.",
      "Payment gateway webhook arrives, passes HMAC signature verification, and checks the event idempotency ledger.",
      "Celery workers compute vendor commission splits and trigger automated payouts via Stripe Connect or Flutterwave.",
    ],
    blueprintNodes: [
      { id: "store", label: "Storefront", sublabel: "React · Cart" },
      { id: "api", label: "Order API", sublabel: "Django REST" },
      { id: "ledger", label: "Ledger DB", sublabel: "PostgreSQL · ACID" },
      { id: "payout", label: "Settlement", sublabel: "Celery · Webhooks" },
    ],
    blueprintMetrics: [
      { label: "TXN MODEL", value: "Atomic ACID" },
      { label: "PAYOUTS", value: "Stripe / FW" },
      { label: "SEARCH", value: "PG Trigram" },
    ],
    decisions: [
      "Enforce an explicit order and payout state machine inside atomic database transactions.",
      "Key incoming payment webhooks by provider event ID to guarantee safe, idempotent replay handling.",
      "Scope vendor SKUs, settlements, and analytics queries strictly to authenticated tenant accounts.",
      "Index catalog search via PostgreSQL pg_trgm instead of adding premature search cluster overhead.",
    ],
    reliability: [
      "Cryptographic webhook signature verification before any state transition",
      "Append-only ledger audit entries for every debit, split, and payout",
      "Row-level select_for_update locks preventing inventory overselling under concurrency",
      "Bounded Celery retry policies for downstream payment gateway timeouts",
    ],
    tradeoff: {
      decision: "PostgreSQL pg_trgm + GIN indexes over a separate Elasticsearch cluster",
      alternative: "Operating Elasticsearch/OpenSearch with dual-write CDC sync pipelines",
      rationale:
        "Keeping catalog search inside PostgreSQL eliminated dual-write consistency bugs, kept transactional filters accurate in real time, and avoided extra cluster ops until catalog scale exceeds millions of SKUs.",
    },
    tech: ["Django", "DRF", "PostgreSQL", "Redis", "Celery", "React"],
    matchedTrack: "Custom Web Applications & SaaS Platforms",
    repoUrl: site.github,
  },
  {
    slug: "rbac-clinical-portal",
    title: "Realtime Operations & RBAC Clinical Portal",
    badge: "Internal Tool & Dashboard · 2026",
    category: "Internal Tool & RBAC",
    year: "2026",
    role: "Architect & Developer",
    summary:
      "Role-segmented operational dashboard supporting live resource allocation, scheduling, WebSocket state broadcasting, and immutable user action logs.",
    keySpecs: [
      "Django Channels WebSockets",
      "Granular RBAC",
      "Immutable audit logs",
      "Exportable CSV/PDF reports",
    ],
    problem:
      "Operational teams working across shifts need synchronized live visibility into resource availability while maintaining strict role segregation and verifiable accountability on sensitive edits.",
    architecture:
      "Django manages domain entities, object-level RBAC policies, and immutable audit logs. Django Channels pushes scoped WebSocket state diffs to a TypeScript/React operator console backed by PostgreSQL.",
    flowSteps: [
      "Operator authenticates and receives role-scoped capability claims mapped to Django permission policies.",
      "ASGI Daphne/Uvicorn upgrades verified connections into department-scoped Django Channels rooms.",
      "Resource mutations commit inside PostgreSQL alongside an append-only audit record capturing actor and field diff.",
      "Channels broadcasts lightweight delta events so connected dashboards update instantaneously without polling.",
    ],
    blueprintNodes: [
      { id: "console", label: "Ops Console", sublabel: "React · TypeScript" },
      { id: "rbac", label: "RBAC Policy", sublabel: "Django Auth" },
      { id: "ws", label: "Channel Layer", sublabel: "ASGI · WebSockets" },
      { id: "audit", label: "Audit Store", sublabel: "PostgreSQL" },
    ],
    blueprintMetrics: [
      { label: "REALTIME", value: "Channels WS" },
      { label: "ACCESS", value: "Granular RBAC" },
      { label: "EXPORTS", value: "CSV / PDF" },
    ],
    decisions: [
      "Centralize permission checks in reusable policy classes applied consistently to REST and WebSocket consumers.",
      "Broadcast minimal room-scoped state deltas over Channels rather than polling heavy list endpoints.",
      "Record actor ID, timestamp, resource reference, and field diff in an append-only audit table.",
      "Generate server-verified CSV and PDF operational reports from normalized query sets.",
    ],
    reliability: [
      "Strict serializer field filtering per operational role",
      "Append-only audit trail prohibiting update and delete mutations on logs",
      "Authenticated WebSocket handshakes with automatic room authorization checks",
      "Parameterized ORM queries and input boundary validation on all mutations",
    ],
    tradeoff: {
      decision: "Django Channels + Redis channel layer over short-interval HTTP polling",
      alternative: "Client-side React Query 5-second interval polling across all shift dashboards",
      rationale:
        "Continuous polling across concurrent operator terminals would create unnecessary read load on PostgreSQL. Scoped WebSocket delta rooms keep UIs live in milliseconds while conserving database connections.",
    },
    tech: ["Django", "Channels", "PostgreSQL", "React", "TypeScript"],
    matchedTrack: "Internal Tools, Ops Dashboards & Workflow Automation",
    repoUrl: site.github,
  },
  {
    slug: "job-scheduling-pipeline",
    title: "Resilient Job-Scheduling & Publishing Pipeline",
    badge: "Automation & Queue Infrastructure · 2026",
    category: "Queue & Automation",
    year: "2026",
    role: "Backend & Systems Developer",
    summary:
      "Multi-tenant scheduling engine with dead-letter queues, exponential backoff retries, rate-limit protection, and per-channel payload validation.",
    keySpecs: [
      "Celery + DLQ failure recovery",
      "Multi-tenant isolation",
      "Webhook monitoring",
      "API rate controls",
    ],
    problem:
      "Scheduled automation pipelines routinely drop tasks silently or trigger duplicate dispatches when upstream third-party APIs rate-limit requests or experience transient outages.",
    architecture:
      "A Python and Django scheduler validates channel payloads upfront, enqueues tenant-isolated jobs into Redis, dispatches via containerized Celery workers with exponential backoff, and routes terminal failures to a dead-letter queue.",
    flowSteps: [
      "Scheduler validates per-channel payload schemas and token scopes before writing jobs to the queue.",
      "Celery Beat enqueues due jobs into tenant-partitioned Redis queues with unique idempotency keys.",
      "Containerized workers acquire per-tenant rate-limit tokens and execute provider adapters.",
      "Transient 429/5xx errors trigger exponential backoff; exhausted retries move cleanly into the DLQ for replay.",
    ],
    blueprintNodes: [
      { id: "sched", label: "Scheduler", sublabel: "Django · Beat" },
      { id: "redis", label: "Broker", sublabel: "Redis Queues" },
      { id: "worker", label: "Workers", sublabel: "Celery · Docker" },
      { id: "dlq", label: "DLQ Monitor", sublabel: "Retries · Alerts" },
    ],
    blueprintMetrics: [
      { label: "RECOVERY", value: "Celery + DLQ" },
      { label: "BACKOFF", value: "Exponential" },
      { label: "RUNTIME", value: "Dockerized" },
    ],
    decisions: [
      "Validate per-channel payload schemas and token scopes before writing jobs to the queue.",
      "Encapsulate downstream integrations behind uniform adapter interfaces with standardized error classification.",
      "Separate transient rate-limit retries from permanent payload failures routed to a dead-letter queue.",
      "Package worker, beat scheduler, and web API topologies with deterministic Docker configuration.",
    ],
    reliability: [
      "Idempotency tokens preventing duplicate dispatch during worker restarts",
      "Per-tenant rate-limit windows protecting shared API quotas",
      "Dead-letter queue retention with inspect and replay workflows",
      "Structured webhook telemetry tracking attempt latency and status codes",
    ],
    tradeoff: {
      decision: "Celery + Redis with explicit DLQ routing over raw cron scripts or heavyweight workflow engines",
      alternative: "Ad-hoc cron jobs or standing up Temporal/Airflow clusters for lightweight webhooks",
      rationale:
        "Cron offers no backoff or dead-letter isolation, while Temporal adds heavy operational footprint for standard webhook and publishing tasks. Celery over Redis gives battle-tested retries and tenant queue isolation inside a lean Docker stack.",
    },
    tech: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "Docker"],
    matchedTrack: "Backend Infrastructure, APIs & Integrations",
    repoUrl: site.github,
  },
];

export const engineeringStandards = [
  {
    number: "01",
    title: "Schema-First Backend Architecture",
    description:
      "Every system starts with normalized PostgreSQL data models, strict API contracts, and clean migration histories so features scale without rewriting the foundation.",
  },
  {
    number: "02",
    title: "Security by Default",
    description:
      "Grounded in formal Cybersecurity training at LAUTECH. Role-based access control, parameterized queries, webhook signature verification, secret isolation, and audit trails are built in from commit one.",
  },
  {
    number: "03",
    title: "End-to-End Ownership",
    description:
      "One engineer across backend APIs, async job queues, React frontends, containerization, and CI/CD. Zero handoff friction between database design and user interface.",
  },
  {
    number: "04",
    title: "Transparent, Iterative Delivery",
    description:
      "Bi-weekly staging deployments, typed codebases, automated test coverage on critical paths, and clear documentation so your team owns every line cleanly.",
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
  description: string;
  deliverables: string[];
  starting: string;
};

export const services: Service[] = [
  {
    title: "Custom Web Applications & SaaS Platforms",
    description:
      "End-to-end multi-tenant applications engineered with Django/DRF and React/TypeScript.",
    deliverables: [
      "Relational schema design & RBAC auth",
      "Billing & subscriptions (Stripe / Flutterwave)",
      "Background workers & async pipelines",
      "Staging & production deploys",
    ],
    starting: "$2,500",
  },
  {
    title: "Internal Tools, Ops Dashboards & Workflow Automation",
    description:
      "Purpose-built operational portals, real-time analytics dashboards, and automation engines that replace fragile spreadsheets.",
    deliverables: [
      "Real-time WebSocket feeds",
      "Role-based permissions & audit logging",
      "CSV & PDF operational reporting",
      "Third-party API sync",
    ],
    starting: "$1,500",
  },
  {
    title: "Backend Infrastructure, APIs & Integrations",
    description:
      "High-reliability REST APIs, webhook pipelines, and payment or service integrations built with OpenAPI documentation.",
    deliverables: [
      "OAuth2 / JWT authentication",
      "Idempotent webhooks with retries",
      "Rate limiting & Celery / Redis queues",
      "Automated pytest suites",
    ],
    starting: "$1,200",
  },
  {
    title: "Performance Audits, Legacy Refactoring & Cloud Deployment",
    description:
      "Rescuing slow or unstable Django/Python codebases, eliminating N+1 queries, containerizing deployments, and setting up observability.",
    deliverables: [
      "Query & profiling audit",
      "Docker + GitHub Actions CI/CD",
      "Zero-downtime cloud setup",
      "Sentry error tracking",
    ],
    starting: "$1,000",
  },
  {
    title: "High-Performance Web Portals & Technical Sites",
    description:
      "Editorial platforms, B2B media/documentation portals, and fast marketing interfaces backed by clean headless architecture.",
    deliverables: [
      "Next.js / React frontend",
      "Structured SEO & metadata",
      "CMS integration",
      "95+ Lighthouse performance",
    ],
    starting: "$700",
  },
];

export const guarantees = [
  {
    number: "01",
    title: "100% Code & IP Ownership",
    description: "Committed directly to your repository from day one.",
  },
  {
    number: "02",
    title: "Milestone-Verified Billing",
    description: "Payments tied to working staging builds, zero black boxes.",
  },
  {
    number: "03",
    title: "Global Timezone Overlap",
    description: "WAT / GMT+1 with full UK/EU hours and US East mornings.",
  },
  {
    number: "04",
    title: "30-Day Post-Launch Support",
    description: "Runbooks, walkthroughs, and stabilization included.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Discovery & Spec",
    description:
      "Technical call or async brief. You receive a written scope, architecture plan, and fixed milestone timeline before any code is written.",
  },
  {
    step: "02",
    title: "Data Model & Contracts",
    description:
      "Database schema, permissions matrix, and API contracts locked early so changes stay cheap.",
  },
  {
    step: "03",
    title: "Staging Sprints",
    description:
      "Twice-weekly updates pushed to a live staging URL with short async walkthroughs so you verify progress continuously.",
  },
  {
    step: "04",
    title: "Deployment & Handover",
    description:
      "Clean production deploy, full Git repository ownership, setup runbooks, and 30 days of post-launch stabilization support.",
  },
] as const;

export const aboutContent = {
  heading: "Built by an engineer who cares how systems hold up in production.",
  paragraphs: [
    "I’m Olatoyosi Ridwan, a full-stack systems engineer operating as Lixxon Tech while completing my B.Tech in Cybersecurity at Ladoke Akintola University of Technology (LAUTECH). I specialize in building the unglamorous, high-leverage software businesses actually run on: web applications, custom internal tools, API backends, and automated workflows.",
    "My academic background in Cybersecurity directly shapes my engineering habits. Authentication flows, permission boundaries, input validation, and audit logging are designed as core infrastructure, never bolted on right before launch.",
    "Whether you need an MVP architected cleanly from scratch, an internal tool that eliminates manual operations, or a backend engineer to stabilize an existing Python/Django system, I work directly with founders and teams across US, UK, and European timezones.",
  ],
  specRows: [
    { label: "ENTITY", value: "Lixxon Tech" },
    { label: "ENGINEER", value: "Olatoyosi Ridwan" },
    { label: "PRIMARY STACK", value: "Python · Django · React · TS" },
    { label: "EDUCATION", value: "B.Tech Cybersecurity, LAUTECH" },
    { label: "TIMEZONE", value: "WAT (GMT+1) · Global Remote" },
    { label: "AVAILABILITY", value: "Late 2026 / Q1 2027", active: true },
  ],
} as const;

export const faqs = [
  {
    q: "What is a typical project timeline?",
    a: "2 to 3 weeks for APIs, internal tools, and dashboards; 4 to 8 weeks for full multi-tenant web applications. Every build begins with a written technical specification so milestones stay grounded.",
  },
  {
    q: "Who owns the source code and intellectual property?",
    a: "100% yours from commit one. Code is pushed directly to your GitHub or GitLab repository with full documentation and deployment runbooks.",
  },
  {
    q: "How do pricing and milestones work?",
    a: "Fixed-scope milestone billing tied to verified staging deliverables, or monthly retainers for ongoing engineering and maintenance.",
  },
  {
    q: "How do you handle timezone overlap for international teams?",
    a: "Based in Lagos, WAT (GMT+1), providing direct overlap with all UK/EU working hours and US East Coast mornings, backed by clear async Loom and written updates.",
  },
  {
    q: "Can you work on an existing codebase or only greenfield builds?",
    a: "Both. I regularly audit, refactor, optimize queries, and ship features inside existing Django and React repositories.",
  },
  {
    q: "Do you sign NDAs and handle confidential data securely?",
    a: "Yes. Standard mutual NDAs are welcome before scoping, and all credentials stay isolated in environment vaults.",
  },
] as const;

export const requirementChips = [
  "Auth & RBAC",
  "Payments / Webhooks",
  "Admin Dashboard",
  "Async Queues / APIs",
  "Cloud Deploy & CI/CD",
  "Existing Codebase Audit",
] as const;

export const timelineOptions = [
  {
    id: "urgent",
    label: "Urgent: 2 to 3 weeks",
    sprintStructure: "Rapid 1-week sprint checkpoints with async staging builds",
    milestoneFormat: "50% scoping kickoff / 50% staging acceptance & production handover",
  },
  {
    id: "standard",
    label: "Standard: 4 to 8 weeks",
    sprintStructure: "Schema lock in Week 1 followed by bi-weekly staging deployments",
    milestoneFormat: "3 milestone gates (Architecture, Core Build, Launch & Handover)",
  },
  {
    id: "retainer",
    label: "Ongoing Retainer",
    sprintStructure: "Weekly engineering cadence with dedicated backlog & priority triage",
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
