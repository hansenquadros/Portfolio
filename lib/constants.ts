// ─── Types ───────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  company: string;
  companyDesc?: string;
  description: string;
  problem: string;
  solution: string;
  metric: { value: string; label: string };
  tech: string[];
  featured: boolean;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  org: string;
  orgDesc?: string;
  duration?: string;
  description: string;
  bullets: string[];
  badges: string[];
}

export interface Skill {
  name: string;
  category: "backend" | "databases" | "cloud" | "frontend" | "ai" | "data";
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export type SkillCategory =
  | "all"
  | "backend"
  | "databases"
  | "cloud"
  | "frontend"
  | "ai"
  | "data";

export const SKILL_CATEGORIES: { key: SkillCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "backend", label: "Backend & APIs" },
  { key: "data", label: "Data Engineering" },
  { key: "databases", label: "Databases" },
  { key: "cloud", label: "Cloud & DevOps" },
  { key: "frontend", label: "Frontend" },
  { key: "ai", label: "AI & LLM" },
];

// ─── Personal Info ───────────────────────────────────────────────────────────

export const PERSONAL = {
  name: "Hansen Quadros",
  title: "Software Engineer | Data Engineer | Full Stack | Python Expert",
  email: "hansenquadros@gmail.com",
  phone: "+971 52 213 3655",
  linkedin: "https://linkedin.com/in/hansenquadros",
  github: "https://github.com/hansenquadros",
  location: "Dubai, UAE",
  availability: "Currently engineering at ClearVue Dubai",
};

// ─── Hero Headline ───────────────────────────────────────────────────────────

export const HERO_HEADLINE = ["The engineer who shows up", "when it matters."];

export const HERO_SUBTEXT =
  "I solve whatever's blocking the business: web apps, data pipelines, DevOps, automation. 5+ years refusing to be boxed in. From enterprise ecommerce to AI-powered platforms, I ship systems that replace manual work with intelligent automation. Dubai-based, globally available.";

// ─── Metrics ─────────────────────────────────────────────────────────────────

export const METRICS = [
  { value: "5+", numericValue: 5, suffix: "+", label: "Years Experience" },
  { value: "4", numericValue: 4, suffix: "", label: "Companies" },
  { value: "15+", numericValue: 15, suffix: "+", label: "Projects Shipped" },
  { value: "40+", numericValue: 40, suffix: "+", label: "Technologies Used" },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: "ai-call-analysis",
    title: "AI Call Analysis Platform",
    company: "ClearVue Dubai",
    companyDesc: "UK-based AI company",
    description:
      "Built a time-optimized web app that lets sales managers review AI-analyzed calls in seconds. Objections, coaching gaps, and opportunity signals surfaced instantly without listening to full recordings.",
    problem:
      "Sales managers manually reviewing hundreds of calls weekly. Slow, subjective, and no data trail for coaching",
    solution:
      "Built a React + Node.js platform on GCP Cloud Run with Pub/Sub event pipelines feeding calls through LLMs into an efficient analysis UI",
    metric: { value: "70%", label: "less manual review, managers coach instead of listen" },
    tech: ["React", "Node.js", "GCP", "Cloud Run", "Pub/Sub", "LLMs"],
    featured: true,
  },
  {
    id: "barqadl",
    title: "BarqAdl: Self-Improving Legal AI",
    company: "Hackathon",
    companyDesc: "Ruya AI Challenge, American University of Dubai",
    description:
      "Multi-agent legal AI covering 6 UAE law domains. A Judge agent scores every response, and the system evolves its own prompt strategies over time.",
    problem:
      "Vulnerable populations in the UAE can't afford legal help across labor, family, criminal, and immigration law",
    solution:
      "Orchestrator spawns specialized sub-agents per domain. A Judge agent evaluates quality. Prompt strategies auto-evolve based on score trends, so the system literally gets smarter with use.",
    metric: {
      value: "6",
      label: "legal domains covered by autonomous agents",
    },
    tech: [
      "Node.js",
      "AWS Bedrock",
      "LangFuse",
      "Supabase",
      "Llama 4",
      "Claude",
      "DeepSeek",
    ],
    featured: false,
  },
  {
    id: "b2b-ecommerce",
    title: "B2B Ecommerce Platform",
    company: "Comco EPP",
    description:
      "Built the company's entire ecommerce operation from zero: product catalog, order management, JWT auth, Shopify storefront, and live ERP sync.",
    problem:
      "3000+ polymer product SKUs managed in spreadsheets with no centralized ordering system",
    solution:
      ".NET + Entity Framework backend with MS SQL, Shopify integration for storefront, and real-time ERP database sync for inventory accuracy",
    metric: { value: "3000+", label: "SKUs managed across B2B ecommerce platform" },
    tech: [".NET", "Entity Framework", "MS SQL", "JWT", "Shopify", "ERP"],
    featured: false,
  },
  {
    id: "price-list-generator",
    title: "Pricing Engine & Automation",
    company: "Comco EPP",
    description:
      "Automated pricing across 2000+ products with customer-specific rules, margin analysis, and direct ERP integration. No more spreadsheets.",
    problem:
      "Sales team spending hours on manual pricing configurations, frequent errors costing margin",
    solution:
      "Angular + FastAPI app with category-specific pricing rules, real-time margin calculations, and automated ERP push",
    metric: { value: "2000+", label: "products priced automatically, spreadsheets gone" },
    tech: ["Angular", "FastAPI", "Python", "MS SQL", "ERP Integration"],
    featured: true,
  },
  {
    id: "e2e-pipeline",
    title: "Cross-Industry Data Pipeline",
    company: "Graphene AI",
    description:
      "Scalable ETL system processing data across Finance, Pharma, and FMCG. Handles everything from raw ingestion to ML-ready datasets with orchestrated workflows.",
    problem:
      "Manual data processing bottlenecks across three different industry verticals",
    solution:
      "Python ETL pipelines with CosmosDB storage, N8N orchestration for workflow automation, and Hive for large-scale data processing",
    metric: { value: "50%", label: "faster data processing across 3 verticals" },
    tech: ["Python", "CosmosDB", "N8N", "ETL", "Hive"],
    featured: false,
  },
  {
    id: "crypto-payment",
    title: "Crypto Payment Gateway",
    company: "Graphene AI",
    description:
      "Integrated cryptocurrency payments into the existing invoicing system. Clients pay in crypto, backend reconciles automatically.",
    problem:
      "International clients needed payment alternatives beyond traditional banking",
    solution:
      "Built a payment gateway integration with wallet management, transaction tracking, and automated invoice reconciliation",
    metric: { value: "100%", label: "automated payment reconciliation" },
    tech: ["Node.js", "REST APIs", "Payment Gateway", "Webhooks"],
    featured: false,
  },
  {
    id: "ai-data-tools",
    title: "AI Training Data Platform",
    company: "Graphene AI",
    description:
      "Suite of internal tools for the AI team: sentiment tagging, SKU mapping, and automated report generation. Solo-built end-to-end.",
    problem:
      "AI team blocked by lack of data preparation tooling. Tagging, mapping, and reporting all done manually",
    solution:
      "Built 3 internal tools: sentiment word tagger, ecommerce SKU mapper, and automated PPT report generator. Each deployed and maintained independently",
    metric: { value: "3", label: "internal tools shipped solo" },
    tech: ["Angular", "Python", "REST APIs", "Automation"],
    featured: false,
  },
];

// ─── Timeline ────────────────────────────────────────────────────────────────

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "2025 – Present",
    title: "Software Engineer - AI Platform",
    org: "ClearVue Dubai",
    orgDesc: "UK-based AI company, energy optimization through automation and analytics",
    duration: "Current",
    description:
      "Building AI-powered platforms that replace manual workflows with intelligent automation",
    bullets: [
      "Built AI Call Analysis Platform with time-optimized React UI, Node.js backend on GCP Cloud Run",
      "Reduced sales manager workload by 70% with LLM-generated insights",
      "Implemented event-driven pipelines (Pub/Sub) for high-volume call processing",
      "Automated energy contract generation workflows",
    ],
    badges: [
      "React",
      "Node.js",
      "GCP",
      "Cloud Run",
      "Pub/Sub",
      "LLMs",
      "Microservices",
    ],
  },
  {
    year: "2024 – 2025",
    title: "ERP Administrator & AI Integration Specialist",
    org: "Comco EPP Middle East DMCC",
    orgDesc: "Global provider of advanced polymer solutions and engineering plastic products",
    duration: "1 yr 6 mo",
    description: "Built enterprise ecommerce and pricing intelligence systems from scratch",
    bullets: [
      "Built B2B ecommerce platform from scratch using .NET, Entity Framework, MS SQL Server",
      "Managed 3000+ product SKUs with schema-first database design",
      "Created pricing & margin app with Angular + FastAPI, 30% faster decision-making",
      "Implemented JWT auth with role-based access, Shopify integration, ERP sync",
      "Designed dynamic dashboards and reports using SQL and data visualization tools",
      "Conducted system audits, reduced operational downtime by 20%",
    ],
    badges: [
      ".NET",
      "Entity Framework",
      "LINQ",
      "MS SQL",
      "JWT",
      "Shopify",
      "Angular",
      "FastAPI",
      "SQL",
    ],
  },
  {
    year: "2021 – 2023",
    title: "Software Engineer - Full Stack & Data Engineering",
    org: "Graphene AI",
    orgDesc: "Singapore-based AI startup, insights for Finance, Pharma, and FMCG",
    duration: "1 yr 11 mo",
    description: "Led end-to-end projects in data engineering and full-stack development",
    bullets: [
      "Led 10+ end-to-end projects in Data Engineering & Full Stack",
      "Implemented scalable ETL workflows, 50% faster data processing",
      "Established CI/CD pipelines with Azure DevOps, 70% faster deployments",
      "Built Node.js backend services and Angular frontends for internal tooling",
    ],
    badges: [
      "Angular",
      "Node.js",
      "FastAPI",
      "Azure DevOps",
      "Docker",
      "Kubernetes",
      "CosmosDB",
      "ETL",
      "Hive",
      "Hadoop",
      "Kafka",
      "PySpark",
      "Pydantic",
      "NGINX",
      "Airflow",
      "Selenium",
    ],
  },
  {
    year: "2021",
    title: "Software Developer - Full Stack",
    org: "Webrino Business Software",
    orgDesc: "Startup delivering Light ERP solutions for small and medium businesses",
    duration: "6 mo",
    description: "First engineering role building web-based ERP systems",
    bullets: [
      "Designed and delivered features for web-based ERP systems",
      "20% improvement in application performance",
      "95% of projects completed on schedule",
    ],
    badges: [".NET", "jQuery", "ERP Systems", "Full Stack"],
  },
  {
    year: "2016",
    title: "IT Support Intern",
    org: "Intercontinental Abu Dhabi",
    orgDesc: "First professional experience in the UAE",
    duration: "1 mo",
    description: "Hardware setup, LAN infrastructure, and on-demand technical support",
    bullets: [
      "Set up and maintained hardware and LAN infrastructures for smooth business operations",
      "Provided on-demand technical support to hotel staff and guests",
    ],
    badges: ["Networking", "IT Infrastructure", "Hardware"],
  },
  {
    year: "2018 – 2021",
    title: "Master of Computer Applications (MCA)",
    org: "R.V. College of Engineering, Bangalore",
    description:
      "Deep study of algorithms, systems design, data structures, cloud computing",
    bullets: [
      "Student Coordinator, Exceptions Fest powered by 8th Mile",
      "Specialized in algorithms, systems design, and cloud computing",
    ],
    badges: ["Python", "Data Structures", "Algorithms", "Cloud Computing"],
  },
  {
    year: "2015 – 2018",
    title: "Bachelor of Computer Applications (BCA)",
    org: "St. Aloysius College, Mangalore",
    description:
      "Foundation in programming, web development, and databases",
    bullets: [
      "Secretary of IT Club, Student Coordinator of Composite Fest",
      "First exposure to programming, web development, and databases",
    ],
    badges: ["Java", "SQL", "HTML/CSS", "JavaScript", "PHP"],
  },
];

// ─── Certifications ──────────────────────────────────────────────────────────

export const CERTIFICATIONS = [
  "IBM Cybersecurity Analyst Specialization",
  "AWS Fundamentals Specialization",
  "Google IT Support Professional Certificate",
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const SKILLS: Skill[] = [
  // Backend & APIs
  { name: "Java", category: "backend" },
  { name: ".NET Framework", category: "backend" },
  { name: "C#", category: "backend" },
  { name: "MVC", category: "backend" },
  { name: "Entity Framework", category: "backend" },
  { name: "LINQ", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "FastAPI", category: "backend" },
  { name: "Flask", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "PHP", category: "backend" },
  { name: "CakePHP", category: "backend" },
  { name: "Pydantic", category: "backend" },
  { name: "Shell Scripting", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "JWT", category: "backend" },
  { name: "OAuth2", category: "backend" },
  { name: "Selenium", category: "backend" },
  // Data Engineering
  { name: "Hive", category: "data" },
  { name: "Hadoop", category: "data" },
  { name: "Kafka", category: "data" },
  { name: "PySpark", category: "data" },
  { name: "ETL Pipelines", category: "data" },
  { name: "Data Modeling", category: "data" },
  { name: "n8n", category: "data" },
  { name: "Airflow", category: "data" },
  { name: "Tableau", category: "data" },
  { name: "Power BI", category: "data" },
  { name: "Matplotlib", category: "data" },
  // Databases
  { name: "MS SQL Server", category: "databases" },
  { name: "PostgreSQL", category: "databases" },
  { name: "MongoDB", category: "databases" },
  { name: "MySQL", category: "databases" },
  { name: "SQLite", category: "databases" },
  { name: "Redis", category: "databases" },
  { name: "CosmosDB", category: "databases" },
  { name: "BigQuery", category: "databases" },
  { name: "Firebase", category: "databases" },
  // Cloud & DevOps
  { name: "GCP", category: "cloud" },
  { name: "Cloud Run", category: "cloud" },
  { name: "Pub/Sub", category: "cloud" },
  { name: "Azure", category: "cloud" },
  { name: "Azure DevOps", category: "cloud" },
  { name: "AWS", category: "cloud" },
  { name: "Docker", category: "cloud" },
  { name: "Kubernetes", category: "cloud" },
  { name: "NGINX", category: "cloud" },
  { name: "CI/CD", category: "cloud" },
  { name: "Git", category: "cloud" },
  // Frontend
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Angular", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "jQuery", category: "frontend" },
  // AI & LLM
  { name: "LLM Integration", category: "ai" },
  { name: "LLM Orchestration", category: "ai" },
  { name: "Multi-Agent Systems", category: "ai" },
  { name: "LangFuse", category: "ai" },
  { name: "AWS Bedrock", category: "ai" },
];

// ─── Services ────────────────────────────────────────────────────────────────

export const SERVICES: Service[] = [
  {
    icon: "brain",
    title: "AI & Data Pipelines",
    description: "LLM platforms, ETL workflows, BigQuery, call analysis",
  },
  {
    icon: "server",
    title: "Fullstack Architecture",
    description: ".NET, Python, Node.js, React, frontend to database",
  },
  {
    icon: "shield",
    title: "DevSecOps",
    description: "CI/CD, Docker, Kubernetes, JWT/OAuth2, secure infra",
  },
  {
    icon: "database",
    title: "ERP & Ecommerce",
    description: "Shopify, ERP sync, B2B platforms, 3000+ SKUs",
  },
];

// ─── Architecture Principles ─────────────────────────────────────────────────

export const ARCHITECTURE_PRINCIPLES = [
  {
    icon: "zap",
    number: "01",
    title: "Ship, then optimize",
    description:
      "Get it live. Measure. Then make it fast. A working system in production teaches more than a perfect system on localhost.",
    proof: "Deployed MVP in 2 weeks → optimized to handle 3000+ SKUs",
  },
  {
    icon: "bot",
    number: "02",
    title: "Automate the boring stuff",
    description:
      "If a human does it twice, a machine should do it forever. Manual workflows are bugs waiting to happen.",
    proof: "Replaced 70% of manual call reviews with LLM pipelines",
  },
  {
    icon: "shield",
    number: "03",
    title: "Security isn't a feature",
    description:
      "Auth, encryption, and access control from day one. Not bolted on after the breach.",
    proof: "JWT + OAuth2 + RBAC baked into every service layer",
  },
  {
    icon: "eye",
    number: "04",
    title: "If you can't measure it, you can't fix it",
    description:
      "Structured logging, tracing, and metrics everywhere. Gut feelings don't debug production at 2 AM.",
    proof: "Reduced system downtime 20% through proactive monitoring",
  },
  {
    icon: "layers",
    number: "05",
    title: "Own the full stack",
    description:
      "Backend, frontend, infra, data. No handoffs, no excuses. The best engineers don't hide behind job titles.",
    proof: "Solo-shipped end-to-end: API → pipeline → dashboard → deploy",
  },
  {
    icon: "git",
    number: "06",
    title: "Build for the team after you",
    description:
      "Clean code, CI/CD, and docs so the next person doesn't curse your name. Your code is your reputation.",
    proof: "Every project ships with tests, types, and deployment scripts",
  },
];

// ─── About Section ───────────────────────────────────────────────────────────

export const ABOUT_PARAGRAPHS = [
  "Small teams, tight deadlines, no room for \"that's not my job.\" I've led those teams. Shipped that code. Whatever's blocking the business, whether it's backend, frontend, infra, or data, I figure it out and get it live.",
  "Over 5+ years I've gone from building ERP solutions for startups to architecting AI-powered analytics platforms at ClearVue Dubai, where I deploy microservices on GCP that process thousands of sales calls through LLMs, replacing 70% of manual review work with AI-generated insights.",
  "My stack spans .NET and Python on the backend, React and Angular on the frontend, GCP/Azure/AWS in the cloud. I've shipped B2B ecommerce platforms managing 3000+ SKUs, built ETL pipelines that cut processing time in half, and designed production-grade services with robust systems and zero excuses.",
];

export const TERMINAL_COMMANDS = [
  {
    command: "hansen --current-role",
    output: "Software Engineer - AI Platform @ ClearVue Dubai",
  },
  {
    command: "hansen --stack",
    output: ".NET | Python | Node.js | React | GCP | Azure | AWS",
  },
  {
    command: "hansen --focus",
    output: "Fullstack Dev | Data Engineering | DevSecOps",
  },
  {
    command: "hansen --superpower",
    output: "Turning manual workflows into AI-powered systems",
  },
  {
    command: "hansen --status",
    output: "Building at ClearVue Dubai, available for freelance",
  },
];

// ─── Contact ─────────────────────────────────────────────────────────────────

export const CONTACT_METHODS = [
  {
    icon: "mail",
    label: "Email",
    value: "hansenquadros@gmail.com",
    href: "mailto:hansenquadros@gmail.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "+971 52 213 3655",
    href: "tel:+971522133655",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/hansenquadros",
    href: "https://linkedin.com/in/hansenquadros",
    external: true,
  },
  {
    icon: "github",
    label: "GitHub",
    value: "github.com/hansenquadros",
    href: "https://github.com/hansenquadros",
    external: true,
  },
];

// ─── Contact Subtext ─────────────────────────────────────────────────────────

export const CONTACT_SUBTEXT =
  "Whether you need a fullstack application, a data pipeline, secure infrastructure, or someone who can architect and ship end-to-end, I'd love to hear about it.";

// ─── Timeline Summary ────────────────────────────────────────────────────────

export const TIMELINE_SUMMARY = [
  { value: "5+", numericValue: 5, suffix: "+", label: "Years" },
  { value: "4", numericValue: 4, suffix: "", label: "Companies" },
  { value: "3", numericValue: 3, suffix: "", label: "Countries" },
  { value: "40+", numericValue: 40, suffix: "+", label: "Technologies" },
  { value: "15+", numericValue: 15, suffix: "+", label: "Projects" },
];

// ─── Nav Links ───────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
