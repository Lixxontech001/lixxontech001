export const site = {
  brand: "Lixxon Tech",
  owner: "Olatoyosi Ridwan",
  role: "Django + React Developer",
  tagline: "Reliable Django backends and React interfaces, designed end to end.",
  email: "lixxontech@gmail.com",
  whatsapp: "https://wa.me/2349040057383?text=Hi%20Lixxon%20Tech%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  github: "https://github.com/lixxontech001",
  linkedin: "",
  cv: "/Olatoyosi_Ridwan_Django_CV.pdf",
  location: "Lagos, Nigeria · Remote worldwide",
  availability: "Open to new project inquiries",
} as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  problem: string;
  architecture: string;
  flow: string[];
  decisions: string[];
  reliability: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    slug: "tradesphere",
    title: "TradeSphere Marketplace",
    category: "Commerce and payments",
    year: "2026",
    role: "Solo Developer",
    summary: "A portfolio marketplace concept for vendor catalogues, buyer checkout, and settlement workflows.",
    problem: "Marketplace flows need to keep vendor inventory, orders, and payment events consistent even when a request is retried.",
    architecture: "A Django REST API coordinates buyer and vendor workflows. PostgreSQL stores the order ledger, while Celery handles work that can safely run outside the request cycle.",
    flow: ["React storefront", "Django REST API", "PostgreSQL ledger", "Celery tasks"],
    decisions: ["Model order state changes explicitly", "Keep payment events idempotent", "Separate vendor inventory by account", "Use indexed search for catalogue queries"],
    reliability: ["Validate webhook signatures", "Record payment event outcomes", "Keep retries safe to repeat", "Protect vendor data at the query layer"],
    tech: ["Django", "DRF", "PostgreSQL", "Celery", "Redis", "React"],
  },
  {
    slug: "mediboard",
    title: "MediBoard Clinical Dashboard",
    category: "Operations and access control",
    year: "2026",
    role: "Solo Developer",
    summary: "A portfolio dashboard concept for scheduling, resource visibility, and role based access patterns.",
    problem: "Clinical operations depend on clear ownership of records and timely visibility into schedules and resource changes.",
    architecture: "Django manages the domain model and permission checks. React presents role specific views, with Django Channels available for updates that need to reach several screens at once.",
    flow: ["React staff views", "Django access layer", "PostgreSQL records", "Channels updates"],
    decisions: ["Keep access rules close to the data", "Separate staff roles and capabilities", "Use explicit audit events", "Keep real time updates scoped to a room"],
    reliability: ["Validate input at the API boundary", "Log sensitive record actions", "Limit each role to necessary fields", "Keep background notifications retryable"],
    tech: ["Django", "PostgreSQL", "Channels", "React", "TypeScript"],
  },
  {
    slug: "postflow",
    title: "PostFlow Publishing Suite",
    category: "Scheduling and job queues",
    year: "2026",
    role: "Solo Developer",
    summary: "A portfolio publishing workflow for scheduled posts, channel specific payloads, and recoverable background jobs.",
    problem: "Scheduled publishing needs to handle provider failures without losing work or creating duplicate posts.",
    architecture: "Django owns workspaces and post state. Celery and Redis run scheduled jobs, while provider adapters keep channel specific behavior out of the core workflow.",
    flow: ["React workspace", "Django scheduler", "Redis queue", "Celery workers"],
    decisions: ["Use a provider adapter per channel", "Make retries visible and bounded", "Validate payloads before enqueueing", "Keep workspace access scoped"],
    reliability: ["Retry temporary provider failures", "Retain failed jobs for review", "Track each publishing attempt", "Respect external rate limits"],
    tech: ["Python", "Django", "Celery", "Redis", "PostgreSQL", "React"],
  },
  {
    slug: "estatepro",
    title: "EstatePro Property Portal",
    category: "Search and internal tools",
    year: "2026",
    role: "Solo Developer",
    summary: "A portfolio property portal concept paired with an agent workspace for listings and lead follow up.",
    problem: "Property teams need useful listing filters and a dependable way to move new enquiries to the right person.",
    architecture: "A React interface consumes a Django REST API. PostgreSQL supports listing and lead records, with location aware search represented as a separate query concern.",
    flow: ["React listing pages", "Django REST API", "PostgreSQL data", "Celery alerts"],
    decisions: ["Keep public and staff views distinct", "Represent listing filters explicitly", "Route leads with a clear assignment rule", "Use structured metadata for listing pages"],
    reliability: ["Validate listing changes", "Keep lead assignment auditable", "Protect staff actions with role checks", "Send alerts through retryable tasks"],
    tech: ["Django", "DRF", "PostgreSQL", "React", "TypeScript"],
  },
];

export const engineeringStandards = [
  {
    number: "01",
    title: "Schema first backend design",
    description: "Start with clear PostgreSQL models, API contracts, and deliberate migrations so new features do not weaken the foundation.",
  },
  {
    number: "02",
    title: "Security by default",
    description: "Cybersecurity study at LAUTECH informs practical choices around permissions, input validation, secret handling, and audit records.",
  },
  {
    number: "03",
    title: "End to end ownership",
    description: "Connect the data model, Django APIs, background jobs, React interface, and deployment without losing context between layers.",
  },
  {
    number: "04",
    title: "Clear, iterative delivery",
    description: "Agree on scope early, share working checkpoints, test critical paths, and leave the codebase documented for its next owner.",
  },
];

export const technicalStack = [
  { label: "Backend and data", items: ["Python", "Django", "Django REST Framework", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets"] },
  { label: "Frontend and interfaces", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vite"] },
  { label: "Infrastructure and tooling", items: ["Docker", "GitHub Actions", "AWS", "Vercel", "Linux", "Sentry", "Stripe", "Flutterwave"] },
];

export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  starting: string;
};

export const services: Service[] = [
  {
    title: "Custom Web Applications and SaaS Platforms",
    description: "Multi tenant applications built with Django, Django REST Framework, React, and TypeScript.",
    deliverables: ["Relational data model and role based access", "Billing and subscription flows", "Background workers", "Staging and production deployment"],
    starting: "$2,500",
  },
  {
    title: "Internal Tools, Operations Dashboards, and Workflow Automation",
    description: "Purpose built portals and dashboards that give teams a clearer view of work and replace fragile manual steps.",
    deliverables: ["Role based permissions", "Live data feeds where needed", "CSV and PDF reporting", "Audit records and service integrations"],
    starting: "$1,500",
  },
  {
    title: "Backend Infrastructure, APIs, and Integrations",
    description: "Documented APIs, webhook flows, and payment or service integrations designed around predictable failure handling.",
    deliverables: ["OAuth2 or JWT authentication", "Idempotent webhooks and retries", "Rate limits and async queues", "Automated tests for critical paths"],
    starting: "$1,200",
  },
  {
    title: "Performance Reviews, Refactoring, and Cloud Deployment",
    description: "Find slow queries, reduce application friction, improve delivery checks, and make Python services easier to operate.",
    deliverables: ["Query and profiling review", "Docker and CI workflows", "Cloud deployment setup", "Error reporting and handover notes"],
    starting: "$1,000",
  },
  {
    title: "Web Portals and Technical Sites",
    description: "Fast public websites, documentation portals, and editorial experiences backed by a maintainable content structure.",
    deliverables: ["React or Next.js interface", "Structured metadata and SEO", "Content management integration", "Performance review before handover"],
    starting: "$700",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery and specification",
    description: "A technical conversation or written brief becomes a clear scope, architecture outline, and milestone plan before development begins.",
  },
  {
    step: "02",
    title: "Data model and contracts",
    description: "Agree on the core records, permissions, API boundaries, and main interface flows while changes are still easy to make.",
  },
  {
    step: "03",
    title: "Staging checkpoints",
    description: "Review working slices on staging, share concise updates, and keep decisions visible as the system takes shape.",
  },
  {
    step: "04",
    title: "Deployment and handover",
    description: "Receive the code, setup notes, deployment walkthrough, and a defined period for launch stabilization.",
  },
];

export const faqs = [
  {
    q: "What is a typical project timeline?",
    a: "Focused APIs, internal tools, and dashboards often take two to three weeks. Larger multi module applications can take four to eight weeks, depending on scope and review cycles.",
  },
  {
    q: "Who owns the source code and intellectual property?",
    a: "You own the project code and agreed deliverables. Work can be committed directly to your GitHub or GitLab repository from the start.",
  },
  {
    q: "How do pricing and milestones work?",
    a: "A written scope comes first. Projects can be priced by milestone against agreed deliverables, with ongoing work discussed separately before it begins.",
  },
  {
    q: "How do you work with teams in other time zones?",
    a: "I am based in Lagos, Nigeria, and work remotely. Written updates and recorded walkthroughs help keep decisions moving across UK, European, and US time zones.",
  },
  {
    q: "Can you work on an existing codebase?",
    a: "Yes. I can review an existing Django or React codebase, explain the findings, and agree on a focused plan for fixes, refactoring, or new features.",
  },
  {
    q: "Can you sign an NDA?",
    a: "Yes. A mutual NDA can be reviewed and signed before project details are shared.",
  },
];
