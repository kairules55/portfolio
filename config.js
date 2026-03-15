/**
 * ═══════════════════════════════════════════════════════════════════════
 *  PORTFOLIO CONFIGURATION
 * ═══════════════════════════════════════════════════════════════════════
 *
 *  Edit this file to update all portfolio content.
 *  Save and refresh the browser — no HTML or CSS changes needed.
 *
 *  COLOR PALETTE — reference by index (1–6):
 *    1 = Red      (#ff3d5a)
 *    2 = Orange   (#ff8c00)
 *    3 = Yellow   (#ffe600)
 *    4 = Green    (#00c96e)
 *    5 = Blue     (#0096ff)
 *    6 = Purple   (#9b5de5)
 */

const SITE_CONFIG = {

  /* ── Meta & SEO ─────────────────────────────────────────────── */
  meta: {
    title:       "Krishana Khatri — Software Engineer",
    description: "Senior Software Engineer specializing in distributed systems and search infrastructure. Experience at Meta, Atlassian, Agoda, and Skit.ai.",
    url:         "https://krishana.dev",
    ogImage:     "",
    keywords:    "software engineer, distributed systems, search infrastructure, backend engineer, Krishana Khatri",
  },

  /* ── Navigation ─────────────────────────────────────────────── */
  nav: {
    logo:          "Kairules55.DEV",
    logoHighlight: "Kairules55",
    links: [
      { label: "Experience", href: "#experience" },
      { label: "Projects",   href: "#projects" },
      { label: "Skills",     href: "#skills" },
      { label: "Contact",    href: "#contact" },
    ],
    statusText:    "Open to opportunities",
    statusEnabled: true,
  },

  /* ── Hero Section ───────────────────────────────────────────── */
  hero: {
    image:           "",
    eyebrow:         "Senior Software Engineer",
    // Supports HTML — use <span class="c1">…</span> through c6 for colored text
    nameHTML:        'KRIS<span class="c1">HA</span>NA<br><span class="c5">KHATRI</span>',
    description:     "Building distributed systems and search infrastructure at scale.",
    companies:       "Meta · Atlassian · Agoda · Skit.ai",
    backgroundNumber: "5",
    chapter:         "Chapter 01 — Identity",
    stats: [
      { value: "5 YRS",  label: "Experience",     color: 1 },
      { value: "100M+",   label: "Users impacted",  color: 4 },
    ],
  },

  /* ── Scrolling Ticker ───────────────────────────────────────── */
  /* Items scroll continuously; duplicated automatically for seamless loop */
  ticker: [
    "Software Engineer",
    "Search Infrastructure",
    "Event-Driven Architecture",
    "Scala · Python · Java · Spring Boot · React · Kafka · Redis",
    "OpenSearch · Vertex AI",
    "Java · Python · Node.js",
  ],

  /* ── Hero Tech Labels (float on cursor hover) ──────────────── */
  heroTechLabels: [
    { label: "Kafka",            color: "#ff3d5a" },
    { label: "Apache Flink",     color: "#ff8c00" },
    { label: "OpenSearch",       color: "#ffe600" },
    { label: "Redis",            color: "#00c96e" },
    { label: "Vertex AI",        color: "#0096ff" },
    { label: "Java",             color: "#9b5de5" },
    { label: "Distributed Sys.", color: "#ff3d5a" },
    { label: "Scala",       color: "#ff8c00" },
    { label: "Python",           color: "#ffe600" },
    { label: "Spring Boot",      color: "#00c96e" },
    { label: "React",     color: "#0096ff" },
    { label: "Python",          color: "#9b5de5" },
    { label: "Event-Driven",     color: "#ff3d5a" },
    { label: "Debezium / CDC",   color: "#ff8c00" },
    { label: "OpenSIPS",         color: "#0096ff" },
    { label: "Microservices",    color: "#9b5de5" },
    { label: "Elasticsearch",    color: "#00c96e" },
    { label: "Saga Pattern",     color: "#ff3d5a" },
  ],

  /* ── Experience ─────────────────────────────────────────────── */
  experience: {
    sectionLabel: "Experience",
    items: [
      {
        year:       "APRIL 2025 — SEPT 2025",
        company:    "META",
        logo:       "meta.avif",
        role:       "Software Engineer — Search & Intern Search",
        color:      1,
        tags:       ["Search Infra", "ML Pipelines"],
        highlights: [
          "Code search integration with regex-to-ML classifier",
          "Workplace community chat indexing via Vertex AI datastore",
          "51% engineering-intent query identification at scale",
        ],
      },
      {
        year:       "AUG 2024 — MARCH 2025",
        company:    "ATLASSIAN",
        logo:       "atlassian.png",
        role:       "Software Engineer — Rovo Indexing and Search Team",
        color:      2,
        tags:       ["OpenSearch", "Indexing"],
        highlights: [
          "Index integrity auditing service built from scratch",
          "OpenSearch major version upgrade across fleet",
          "Zero-downtime migration for critical indexing pipeline",
        ],
      },
      {
        year:       "SEPT 2022 — MARCH 2024",
        company:    "AGODA",
        logo:       "agoda.png",
        role:       "Software Engineer — Fraud Back Office",
        color:      5,
        tags:       ["Fraud Systems", "Automation"],
        highlights: [
          "Automated dispute resolution replacing manual agents",
          "Chargeback workflow with SLA-aware escalation",
          "Durable orchestration for fraud investigation pipeline",
        ],
      },
      {
        year:       "NOV 2020 — SEPT 2022",
        company:    "SKIT.AI",
        logo:       "skit.png",
        role:       "Founding Engineer — Conversational AI",
        color:      6,
        tags:       ["Voice Infra", "Conversational AI"],
        highlights: [
          "ASR/TTS orchestration pipeline built from ground up",
          "OpenSIPS load balancer for voice infrastructure",
          "Core platform architecture as first engineering hire",
        ],
      },
    ],
  },

  /* ── Projects ───────────────────────────────────────────────── */
  /* nameHTML supports <br> for line breaks */
  projects: {
    sectionLabel: "Projects",
    items: [
      {
        nameHTML:     "PHANGAN<br>CONNECT",
        tags:         ["React Native", "Node.js", "Maps API"],
        description:  "A travel social app for Koh Phangan, Thailand — helping travellers find each other and discover nearby activities in real time.",
        color:        1,
      },
      {
        nameHTML:     "DISPUTE<br>RESOLVER",
        tags:         ["Kafka", "Flink", "ClickHouse"],
        description:  "Automated bank → Agoda → hotel chargeback workflow, replacing manual agents with durable orchestration and SLA-aware escalation.",
        color:        2,
      },
      {
        nameHTML:     "DJ MIXING<br>AI APP",
        tags:         ["AI/ML", "Audio DSP", "Style Transfer"],
        description:  "AI-powered DJ app combining playlist sourcing with artist-style transfer — mix tracks in the style of any DJ using local RTX 3070 Ti.",
        color:        5,
      },
      {
        nameHTML:     "CODE<br>SEARCH",
        tags:         ["Vertex AI", "Search", "ML"],
        description:  "Meta internal code search with regex classifier vs ML tradeoff — identifying engineering-intent queries with 51% precision at scale.",
        color:        6,
      },
    ],
  },

  /* ── Skills ─────────────────────────────────────────────────── */
  /* gradient: [fromColorIndex, toColorIndex] for the progress bar */
  skills: {
    sectionLabel: "Expertise",
    categories: [
      {
        title:    "Core Engineering",
        gradient: [1, 2],
        items: [
          { name: "Distributed Systems",        level: 95 },
          { name: "Search Infrastructure",       level: 90 },
          { name: "Event-Driven Architecture",   level: 88 },
          { name: "Java / Spring Boot",          level: 82 },
          { name: "Python",                      level: 85 },
        ],
      },
      {
        title:    "Platforms & Tools",
        gradient: [5, 6],
        items: [
          { name: "Kafka / Flink",              level: 88 },
          { name: "OpenSearch / Elasticsearch",  level: 87 },
          { name: "Redis / ClickHouse",          level: 80 },
          { name: "Vertex AI / ML Pipelines",    level: 75 },
          { name: "React Native / Node.js",      level: 78 },
        ],
      },
    ],
  },

  /* ── Contact ────────────────────────────────────────────────── */
  contact: {
    sectionLabel: "Let's Build",
    headingHTML:   "GET IN<br>TOUCH",
    description:   "Open to senior engineering roles at top-tier companies. Let's talk distributed systems, search infra, or anything exciting you're building.",
    links: [
      { label: "Send a Message", url: "mailto:hello@krishana.dev", primary: true },
      { label: "LinkedIn",       url: "https://linkedin.com/in/krishana",  external: true },
      { label: "GitHub",         url: "https://github.com/krishana",       external: true },
      { label: "Resume PDF",     url: "#" },
    ],
  },

  /* ── Footer ─────────────────────────────────────────────────── */
  footer: {
    name: "Krishana Khatri",
    links: [
      { label: "LinkedIn", url: "https://linkedin.com/in/krishana" },
      { label: "GitHub",   url: "https://github.com/krishana" },
      { label: "Resume",   url: "#" },
    ],
  },
};
