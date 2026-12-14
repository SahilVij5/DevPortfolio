/**
 * Single source of truth for all site copy.
 * Placeholders still to fill in are marked with [BRACKETS] — see README.
 */

export type TechIcon =
  | "python"
  | "django"
  | "drf"
  | "celery"
  | "api"
  | "webhook"
  | "jwt"
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "motion"
  | "postgresql"
  | "mongodb"
  | "redis"
  | "aws"
  | "gcp"
  | "docker"
  | "digitalocean"
  | "railway"
  | "vercel"
  | "githubactions"
  | "git"
  | "upi"
  | "bank"
  | "bill"
  | "kafka"
  | "kubernetes"
  | "rabbitmq"
  | "pytest";

export type Tech = { name: string; icon: TechIcon };

export type TechGroup = { label: string; items: Tech[] };

export type SocialKind = "github" | "linkedin" | "email" | "resume";

export type Social = {
  kind: SocialKind;
  label: string;
  handle: string;
  href: string;
  external: boolean;
};

export type Clock = { label: string; city: string; timeZone: string };

export type ExperienceItem = {
  role: string;
  company: string;
  /** Leave as a [PLACEHOLDER] to hide it; the period then reads "Until {end}". */
  start: string;
  end: string;
  location: string;
  bullets: string[];
};

export type ProjectStatus = "Live" | "Production";

export type ProjectArt = "rewards" | "payhub" | "bbps" | "streaming" | "marketplace";

export type Project = {
  slug: string;
  title: string;
  /** Short word drawn as the big outlined logotype on the card art. */
  logotype: string;
  status: ProjectStatus;
  liveUrl?: string;
  summary: string;
  highlights: [string, string];
  tags: string[];
  art: ProjectArt;
};

export type SectionCopy = { eyebrow: string; title: string };

/** A run of text where `strong` segments are rendered bold. */
export type RichText = { text: string; strong?: boolean }[];

const GITHUB_USERNAME = "SahilVij5";
const EMAIL = "sahilvij.me@gmail.com";

export const site = {
  name: "Sahil Vij",
  /** Monogram used in the logo mark and the photo placeholder. */
  initials: "SV",
  url: "[SITE_URL]",
  role: "Software Engineer (SDE) · Full-Stack · Payments & Commerce",
  /** Status pill under the role line. */
  status: "Available for work",
  tagline:
    "I build complete products end-to-end, from Postgres schemas and payment webhooks to the Next.js UI your users actually touch.",
  description:
    "Sahil Vij is a solo full-stack software engineer in Delhi NCR who ships real payment and commerce products with Django, Next.js, and PostgreSQL.",
  githubUsername: GITHUB_USERNAME,
  email: EMAIL,
  resumePath: "/resume.pdf",
  photo: {
    src: "/me.jpg",
    alt: "Portrait of Sahil Vij",
  },

  sections: {
    about: { eyebrow: "About", title: "What I do" },
    github: { eyebrow: "GitHub", title: "Contribution activity" },
    skills: { eyebrow: "Skills", title: "Technologies" },
    experience: { eyebrow: "Experience", title: "Where I've worked" },
    projects: { eyebrow: "Projects", title: "Featured projects" },
  } satisfies Record<string, SectionCopy>,

  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
  ],

  info: {
    work: {
      title: "Software Development Engineer",
      company: "GSX Solutions",
      note: "Fintech, UPI payments",
    },
    stack: ["Django", "DRF", "Next.js", "TypeScript", "PostgreSQL"],
    location: "Delhi NCR, India",
    availability: "Open to hybrid (Gurugram preferred) & remote",
    clocks: [
      { label: "IST", city: "New Delhi", timeZone: "Asia/Kolkata" },
      { label: "GST", city: "Dubai", timeZone: "Asia/Dubai" },
      { label: "UK", city: "London", timeZone: "Europe/London" },
      { label: "PT", city: "San Francisco", timeZone: "America/Los_Angeles" },
    ] satisfies Clock[],
  },

  socials: [
    {
      kind: "github",
      label: "GitHub",
      handle: `@${GITHUB_USERNAME}`,
      href: `https://github.com/${GITHUB_USERNAME}`,
      external: true,
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      handle: "Sahil Vij",
      href: "[LINKEDIN_URL]",
      external: true,
    },
    {
      kind: "email",
      label: "Email",
      handle: EMAIL,
      href: `mailto:${EMAIL}`,
      external: false,
    },
    {
      kind: "resume",
      label: "Resume",
      handle: "PDF",
      href: "/resume.pdf",
      external: false,
    },
  ] satisfies Social[],

  about: {
    paragraphs: [
      "I'm a backend-first full-stack engineer at a UPI payments startup, where I'm effectively a one-person product team. I've shipped 10+ production platforms (UPI pay-in/payout integrations, BBPS bill payments, a multi-tenant rewards & payouts SaaS, a pay-per-view streaming platform, gift card and voucher systems, and multi-vendor e-commerce), plus 50+ websites before that.",
      "I like the unglamorous parts that make products trustworthy: clean data models, idempotent-feeling payment flows, tenant isolation, and deployments that don't wake anyone up.",
    ],
    bullets: [
      [
        { text: "Integrated " },
        { text: "UPI pay-in/payout orchestration (PayHub)", strong: true },
        { text: " with " },
        { text: "webhook signature verification", strong: true },
        { text: ", pending-transaction polling, and refund handling." },
      ],
      [
        { text: "Built " },
        { text: "multi-tenant SaaS", strong: true },
        { text: " isolation with " },
        { text: "PostgreSQL Row-Level Security", strong: true },
        { text: "." },
      ],
      [
        { text: "Ship fast with " },
        { text: "Django + DRF + Celery", strong: true },
        { text: " on the back and " },
        { text: "Next.js + TypeScript", strong: true },
        { text: " on the front, deployed on " },
        { text: "AWS, GCP, DigitalOcean, and Vercel", strong: true },
        { text: "." },
      ],
    ] satisfies RichText[],
  },

  technologies: [
    {
      label: "Backend",
      items: [
        { name: "Python", icon: "python" },
        { name: "Django", icon: "django" },
        { name: "Django REST Framework", icon: "drf" },
        { name: "Celery", icon: "celery" },
        { name: "REST APIs", icon: "api" },
        { name: "Webhooks", icon: "webhook" },
        { name: "JWT", icon: "jwt" },
      ],
    },
    {
      label: "Frontend",
      items: [
        { name: "Next.js", icon: "nextjs" },
        { name: "React", icon: "react" },
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "Framer Motion", icon: "motion" },
      ],
    },
    {
      label: "Data",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Redis", icon: "redis" },
      ],
    },
    {
      label: "Cloud & DevOps",
      items: [
        { name: "AWS", icon: "aws" },
        { name: "GCP", icon: "gcp" },
        { name: "Docker", icon: "docker" },
        { name: "DigitalOcean", icon: "digitalocean" },
        { name: "Railway", icon: "railway" },
        { name: "Vercel", icon: "vercel" },
        { name: "GitHub Actions", icon: "githubactions" },
        { name: "Git", icon: "git" },
      ],
    },
    {
      label: "Payments",
      items: [
        { name: "UPI", icon: "upi" },
        { name: "IMPS/NEFT/RTGS", icon: "bank" },
        { name: "BBPS", icon: "bill" },
      ],
    },
  ] satisfies TechGroup[],

  learning: {
    label: "Currently learning",
    items: [
      { name: "Kafka", icon: "kafka" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "RabbitMQ", icon: "rabbitmq" },
      { name: "pytest", icon: "pytest" },
    ] satisfies Tech[],
  },

  experience: [
    {
      role: "Software Development Engineer",
      company: "GSX Solutions Pvt. Ltd.",
      start: "July 2025",
      end: "Present",
      location: "New Delhi",
      bullets: [
        "One-person product team owning architecture, backend, frontend, and deployment for 10+ production platforms.",
        "Integrated the company's in-house PayHub UPI pay-in/payout platform: payment intents, signed webhook callbacks, pending-status polling, failure and refund handling.",
        "Built a multi-vendor marketplace in 6 weeks (seller/buyer accounts, checkout, order lifecycle, transactional emails, auto-generated PDF invoices) and migrated lakhs of ledger rows into PostgreSQL.",
        "Shipped a video platform with pay-per-view + subscriptions on one wallet, Cloudflare Stream signed URLs, and Celery jobs; plus gift card and digital voucher/wallet platforms on supplier APIs.",
      ],
    },
    {
      role: "Freelance Web Developer",
      company: "Self-employed",
      start: "[START_MONTH_YEAR]",
      end: "June 2025",
      location: "Delhi NCR / Remote",
      bullets: [
        "Business websites and online stores on Shopify, WordPress, and custom code; custom GST-ready invoicing apps for organisations.",
      ],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      slug: "rewardhub",
      title: "RewardHub",
      logotype: "RewardHub",
      status: "Live",
      liveUrl: "https://frolerstream.com",
      summary: "Multi-tenant rewards & business payouts SaaS.",
      highlights: ["Postgres RLS tenant isolation", "UPI / IMPS / NEFT payout flows"],
      tags: ["Next.js", "TypeScript", "Django", "DRF", "PostgreSQL"],
      art: "rewards",
    },
    {
      slug: "payhub-integration",
      title: "PayHub Integration",
      logotype: "PayHub",
      status: "Production",
      summary: "UPI pay-in/payout across multiple gateways inside product apps.",
      highlights: ["signed webhook verification", "pending-txn polling + refunds"],
      tags: ["Django", "DRF", "Celery", "PostgreSQL"],
      art: "payhub",
    },
    {
      slug: "bbps-bill-payments",
      title: "BBPS Bill Payments",
      logotype: "BBPS",
      status: "Production",
      summary: "Bill fetch, bill pay, and recharges via BBPS aggregator APIs.",
      highlights: ["checksum-signed requests", "biller/operator mapping"],
      tags: ["Python", "Django", "REST APIs", "JWT", "Postman"],
      art: "bbps",
    },
    {
      slug: "streaming-platform",
      title: "Streaming Platform",
      logotype: "Streaming",
      status: "Production",
      summary: "Pay-per-view and subscriptions running side by side on one wallet.",
      highlights: ["48-hour access windows", "Cloudflare Stream signed URLs"],
      tags: ["Django", "DRF", "Next.js", "Celery", "Cloudflare"],
      art: "streaming",
    },
    {
      slug: "multi-vendor-marketplace",
      title: "Multi-vendor Marketplace",
      logotype: "Marketplace",
      status: "Production",
      summary: "Full marketplace shipped solo in 6 weeks.",
      highlights: ["auto-generated PDF invoices", "lakhs of ledger rows migrated"],
      tags: ["Django", "Next.js", "PostgreSQL", "Docker"],
      art: "marketplace",
    },
  ] satisfies Project[],

  /** Number of projects shown on the home page. */
  featuredCount: 4,

  footer: {
    signoff: "Designed & built by Sahil Vij.",
  },
};

export type Site = typeof site;
