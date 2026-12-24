// ============================================================================
// VEYCA.DEV — CENTRAL SITE CONFIGURATION
// ----------------------------------------------------------------------------
// This is the single file that drives almost every piece of content on the
// website: brand info, hero copy, services, tech stack, projects, timeline,
// social links, contact details and SEO metadata.
//
// You should be able to update the entire site — add a project, rename a
// service, swap a social link — by editing values in this file only. None
// of the values below are duplicated inside components; components just
// read from `siteConfig` and render whatever is here.
//
// Sections are numbered and heavily commented so it's obvious what each
// field controls and where it shows up on the page.
// ============================================================================

// ----------------------------------------------------------------------------
// 1. BRAND
// Core identity values used in the navbar, footer, favicon references and
// structured data (JSON-LD). Change these to rebrand the site.
// ----------------------------------------------------------------------------
export const brand = {
  // Shown in the navbar and footer.
  name: "veyca.dev",
  // Full production domain — used for canonical URLs, sitemap, JSON-LD, OG tags.
  url: "https://veyca.dev",
  // Short, one-line description of the brand (used in structured data).
  tagline: "Developer & digital solutions studio.",
  // Path to the logo mark, placed in /public. Swap the file to change the mark
  // everywhere it appears (navbar, footer, favicon generation, OG image).
  logo: "/images/logo/veyca-mark.svg",
  // The one official brand colour. Every purple in the UI derives from the
  // `--color-brand` CSS token in globals.css, which is set to this value —
  // if you change the brand colour, update it there, not here.
  primaryColor: "#5E17EB",
};

// ----------------------------------------------------------------------------
// 2. PERSONAL / ABOUT
// Powers the "About" section. Replace the placeholder bio paragraphs with
// your own — nothing here is invented as fact on the live site beyond what
// you write in this object.
// ----------------------------------------------------------------------------
export const about = {
  name: "Rafael",
  role: "Developer & Founder of veyca.dev",
  location: "Available worldwide · remote-first",
  // Path to a profile photo. Drop your image at this path in /public.
  image: "/images/profile/profile.png",
  // Short paragraphs rendered in order in the About section. Keep each one
  // focused on a single idea (introduction, approach, interests, philosophy).
  bio: [
    "I'm the developer behind veyca.dev — a small studio focused on building websites, web applications and digital products that are fast, considered and built to last.",
    "My approach is to keep things simple: clear structure, clean code and design decisions that serve the people using the product, not just the demo.",
    "I'm particularly interested in modern web tooling, developer experience and using AI thoughtfully to move faster without cutting corners.",
  ],
  // Short tags describing focus areas / interests, shown as pills under the bio.
  interests: ["Web Development", "Web Applications", "AI & Automation", "Design Systems"],
  // A one-line personal working philosophy, displayed as a pull-quote.
  philosophy: "Good software is simple to use and honest about what it does.",
};

// ----------------------------------------------------------------------------
// 3. HERO
// Controls the very first thing a visitor sees. `availability.enabled` lets
// you turn the status pill off entirely (e.g. when fully booked).
// ----------------------------------------------------------------------------
export const hero = {
  eyebrow: "VEYCA.DEV",
  // Keep this short — it's rendered at very large type sizes.
  headline: "Building digital experiences that actually work.",
  // Supporting paragraph under the headline. Only mention services that are
  // actually configured in `services` below.
  description:
    "veyca.dev is a development studio building modern websites, web applications and digital products — combining clean engineering with considered design.",
  primaryCta: { label: "View my work", href: "/projects" },
  secondaryCta: { label: "Let's talk", href: "/contact" },
  availability: {
    enabled: true,
    label: "Available for selected projects",
  },
};

// ----------------------------------------------------------------------------
// 4. SERVICES ("What I Do")
// Add, remove, reorder or rename services freely — each entry is rendered as
// a card. `icon` refers to a lucide-react icon name (see the full list at
// https://lucide.dev/icons). Order in this array = order on the page.
// ----------------------------------------------------------------------------
export type Service = {
  title: string;
  description: string;
  icon: string; // lucide-react icon name, e.g. "Code2"
};

export const services: Service[] = [
  {
    title: "Web Development",
    description: "Modern, responsive websites built for performance, usability and conversion.",
    icon: "Code2",
  },
  {
    title: "Web Applications",
    description: "Custom web applications and interactive digital products, from idea to deployment.",
    icon: "LayoutPanelTop",
  },
  {
    title: "AI & Automation",
    description: "AI-powered tools and automation that remove repetitive work from your workflow.",
    icon: "Sparkles",
  },
  {
    title: "Digital Experiences",
    description: "Custom digital experiences that combine thoughtful design with solid engineering.",
    icon: "Layers",
  },
];

// ----------------------------------------------------------------------------
// 4. PROJECTS ("Selected Work")
// This is the most important content block. Add a project by pushing a new
// object into this array — nothing else needs to change. Set `featured: true`
// on up to ~2 projects to give them a larger card in the grid.
// Images: place project screenshots at /public/images/projects/<name>.jpg
// (or .webp) and reference that path in `image` below.
// ----------------------------------------------------------------------------
export type Technology = {
  name: string;
  icon: string; // lucide-react icon name used as a generic fallback glyph
  url?: string;
};

export const technologies: Technology[] = [
  { name: "TypeScript", icon: "FileCode2", url: "https://www.typescriptlang.org" },
  { name: "JavaScript", icon: "FileCode2", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { name: "React", icon: "Atom", url: "https://react.dev" },
  { name: "Next.js", icon: "Triangle", url: "https://nextjs.org" },
  { name: "Python", icon: "FileCode", url: "https://www.python.org" },
  { name: "HTML", icon: "FileCode3", url: "https://html.spec.whatwg.org/multipage/" },
  { name: "FastAPI", icon: "Zap", url: "https://fastapi.tiangolo.com" },
  { name: "Node.js", icon: "Hexagon", url: "https://nodejs.org" },
  { name: "Git", icon: "GitBranch", url: "https://git-scm.com" },
  { name: "GitHub", icon: "Github", url: "https://github.com" },
  { name: "Cloudflare", icon: "Cloud", url: "https://www.cloudflare.com" },
];

// ----------------------------------------------------------------------------
// 6. PROJECTS ("Selected Work")
// This is the most important content block. Add a project by pushing a new
// object into this array — nothing else needs to change. Set `featured: true`
// on up to ~2 projects to give them a larger card in the grid.
//
// Images: place project screenshots at /public/images/projects/<name>.jpg
// (or .webp) and reference that path in `image` below.
// ----------------------------------------------------------------------------
export type Project = {
  slug: string; // used for the project detail view, must be unique + URL-safe
  title: string;
  description: string; // short card description
  category: string;
  year: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  // Longer-form detail shown in the project modal/detail view.
  detail: {
    overview: string;
    problem: string;
    solution: string;
    role: string;
    outcome: string;
  };
};

export const projects: Project[] = [
  
  {
    slug: "swatchwell",
    title: "Swatchwell",
    description: "Unlock your wardrobe's full potential with Swatchwell. Get personalized outfit combinations that let your unique style shine every day.",
    category: "Web Application",
    year: "2026",
    image: "/images/projects/swatchwell-logo.png",
    technologies: ["TypeScript", "CSS", "SQL"],
    liveUrl: "https://swatchwell.veyca.dev",
    githubUrl: "https://github.com/rafaelvandewiele/Swatchwell",
    featured: true,
    detail: {
      overview: "Unlock your wardrobe's full potential with Swatchwell. Get personalized outfit combinations that let your unique style shine every day.",
      problem: "People don't know the perfect outfit combinations.",
      solution: "Swatchwell gives every person the perfect outfit combination, so they can go outside with the best style.",
      role: "Development",
      outcome: "An open-source tool free available for everyone.",
    },
  },
  
  {
    slug: "deeplens",
    title: "Deeplens",
    description: "Open-source tool that checks if an image or a video was created by a human or generated by AI.",
    category: "Web Application",
    year: "2026",
    image: "/images/projects/deeplens-logo.svg",
    technologies: ["Python", "JavaScript", "CSS", "HTML"],
    liveUrl: "",
    githubUrl: "https://github.com/rafaelvandewiele/Deeplens",
    featured: false,
    detail: {
      overview: "DeepLens is a free, open-source tool that analyses images and videos to determine whether they were created by a human or generated by AI. It uses multiple heuristic analysis techniques — no external APIs, no cloud services — everything runs locally on your machine.",
      problem: "People don't know what's real anymore.",
      solution: "This let people know if an image or video was created by human or generated by AI.",
      role: "Design, development and content.",
      outcome: "An open-source tool free available for everyone.",
    },
  },
  
  {
    slug: "veyca-dev",
    title: "veyca.dev",
    description: "The design and build of this personal brand and portfolio site.",
    category: "Web Development",
    year: "2026",
    image: "/images/projects/veyca.dev.png",
    technologies: ["TypeScript", "CSS", "JavaScript"],
    liveUrl: "https://veyca.dev",
    githubUrl: "",
    featured: false,
    detail: {
      overview:
        "A ground-up personal brand and portfolio site built to present veyca.dev's work clearly and load fast on any device.",
      problem:
        "Needed a single, credible place to point potential clients that reflected the quality of the work, not a generic template.",
      solution:
        "A static, config-driven Next.js site with a strict design system so all content can be edited from one file without touching components.",
      role: "Design, engineering and content.",
      outcome: "A fast, accessible, fully responsive site ready to deploy on Cloudflare Pages.",
    },
  },
  
  {
    slug: "swatchwell",
    title: "Swatchwell",
    description: "A personal style guide, right in your pocket.",
    category: "Web Application",
    year: "2026",
    image: "/images/projects/swatchwell-logo.png",
    technologies: ["TypeScript", "CSS", "SQL"],
    liveUrl: "https://swatchwell.veyca.dev",
    githubUrl: "https://github.com/rafaelvandewiele/Swatchwell",
    featured: false,
    detail: {
      overview: "Unlock your wardrobe's full potential with Swatchwell. Get personalized outfit combinations that let your unique style shine every day.",
      problem: "People don't know the perfect outfit combinations.",
      solution: "Swatchwell gives every person the perfect outfit combination, so they can go outside with the best style.",
      role: "Development",
      outcome: "An open-source tool free available for everyone.",
    },
  },
  
  {
      slug: "voyut",
  title: "Voyut",
  description: "An AI Code Assistent",
  category: "AI and Web Application",
  year: "2026",
  image: "/images/projects/voyut-icon.svg",
  technologies: ["TypeScript", "CSS", "JavaScript", "HTML"],
  liveUrl: "https://voyut.veyca.dev",
  githubUrl: "https://github.com/rafaelvandewiele/Voyut",
  featured: false,
  detail: {
    overview: "Your AI-powered code assistant. Write, debug, explain, and optimize code with ease.",
    problem: "Helping with small code writing tasks.",
    solution: "An AI assistant that helps you writing your own code.",
    role: "Design, development and content.",
    outcome: "An open-source tool free available for everyone.",
  },
  },
  
  {
      slug: "nova-eyewear",
  title: "Nova",
  description: "Premium Eyewear",
  category: "Web Development",
  year: "2026",
  image: "/images/projects/nova-favicon.svg",
  technologies: ["TypeScript", "CSS", "HTML", "JavaScript"],
  liveUrl: "https://nova.veyca.dev",
  githubUrl: "",
  featured: false,
  detail: {
    overview: "/",
    problem: "/",
    solution: "/",
    role: "Developer",
    outcome: "A portfolio project.",
  },
  },
  
  //{
  //    slug: "pulseforge",
  //title: "PulseForge",
  //description: "An AI Adaptive Fitness Platform",
  //category: "Automation and Application",
  //year: "2026",
  //image: "/images/projects/project-three.jpg",
  //technologies: ["Python", "FastAPI"],
  //liveUrl: "",
  //githubUrl: "",
  //featured: false,
  //detail: {
  //  overview: "Replace this with a short overview of the project.",
  //  problem: "What problem was this project solving?",
  //  solution: "What was built to solve it?",
  //  role: "Your role on the project.",
  //  outcome: "What was the result?",
  //},
  //},
];

// ----------------------------------------------------------------------------
// 7. TIMELINE ("My Journey")
// Chronological milestones. `type` controls the accent used for the node —
// "milestone" (brand purple) or "project" (neutral) — purely visual.
// ----------------------------------------------------------------------------
export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
  type: "milestone" | "project";
};

export const timeline: TimelineEntry[] = [
    {
      year: "2026 - 2027",
      title: "Traugily",
      description: "Creating an online fitness coaching app, work in progress.",
      type: "milestone",
    },
  {
    year: "2026",
    title: "Website development",
    description: "Creating websites for companies and local businesses.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "Swatchwell",
    description: "Creating an app that helps people with their outfit styling.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "veyca.dev",
    description: "Started building veyca.dev as a dedicated development brand and studio.",
    type: "milestone",
  },
  {
    year: "2025",
    title: "Javascript and more",
    description: "Learned myself coding in Javascript, C++ and more.",
    type: "project",
  },
  {
    year: "2025",
    title: "Python",
    description: "Started learning Python at school.",
    type: "project",
  },
  {
    year: "2024",
    title: "First business",
    description: "Created my first websites and full working programs.",
    type: "milestone",
  },
  {
    year: "2022",
    title: "Getting started",
    description: "Started learning coding at school.",
    type: "milestone",
  },
];

// ----------------------------------------------------------------------------
// 8. SOCIALS ("Find Me Online")
// Only platforms with a non-empty `url` are rendered — leave a `url` blank
// to hide a platform without deleting the entry. `icon` maps to a
// lucide-react icon name.
// ----------------------------------------------------------------------------
export type Social = {
  name: string;
  url: string;
  icon: string;
};

export const socials: Social[] = [
  { name: "GitHub", url: "https://github.com/rafaelvandewiele", icon: "Github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/veyca/", icon: "Linkedin" },
  { name: "X", url: "", icon: "Twitter" },
  { name: "Instagram", url: "", icon: "Instagram" },
  { name: "YouTube", url: "", icon: "Youtube" },
  { name: "Discord", url: "", icon: "MessageCircle" },
];

// ----------------------------------------------------------------------------
// 9. CONTACT
// `formEndpoint` should be a form-submission provider URL (e.g. Formspree,
// Getform, a Cloudflare Worker/Pages Function). If left empty, the contact
// form falls back to opening the visitor's email client via `mailto:` —
// see src/components/sections/Contact.tsx for that logic.
// ----------------------------------------------------------------------------
export const contact = {
  email: "hello@veyca.dev",
  phone: "+32 456 53 87 60",
  location: "Remote — worldwide",
  // Use the local API route which forwards submissions to Resend.
  formEndpoint: "/api/contact",
  enabled: true,
  headline: "Have a project in mind?",
  description: "Let's build something worth talking about.",
  ctaLabel: "Get in touch",
};

// ----------------------------------------------------------------------------
// 10. NAVIGATION
// Drives both the desktop navbar and the mobile menu. `href` values starting
// with "#" scroll to a section id on the homepage.
// ----------------------------------------------------------------------------
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Timeline", href: "/timeline" },
  { label: "Contact", href: "/contact" },
];

export const navCta = { label: "Let's Talk", href: "/contact" };

// ----------------------------------------------------------------------------
// 11. FOOTER
// `legal` links only render if `enabled` is true — flip to false to hide the
// footer's legal row entirely until you have real Privacy/Terms pages.
// ----------------------------------------------------------------------------
export const footer = {
  description: "A development studio building websites, web applications and digital products.",
  legal: {
    enabled: true,
    privacyHref: "/privacy",
    termsHref: "/terms",
  },
};

// ----------------------------------------------------------------------------
// 12. SEO
// Defaults used by src/app/layout.tsx for <title>, <meta description>, Open
// Graph and Twitter cards, and used as the base for JSON-LD structured data.
// ----------------------------------------------------------------------------
export const seo = {
  // Homepage title: uses service keywords while keeping the brand visible in search results.
  defaultTitle: "Web Development Studio for Websites & Apps | veyca.dev",
  titleTemplate: "%s — veyca.dev",
  description:
    "veyca.dev is a development studio building modern websites, web applications and digital products with clean engineering and considered design.",
  keywords: [
    "veyca.dev",
    "web development",
    "web applications",
    "software developer",
    "digital products",
    "developer portfolio",
  ],
  // Path to the default social share image, 1200x630px recommended.
  ogImage: "/images/og/og-default.png",
  twitterHandle: "",
};

// ----------------------------------------------------------------------------
// 13. THEME
// Re-exported so components/config consumers can read raw colour values in
// JS (e.g. for inline SVG gradients) without importing globals.css. The
// source of truth for actual rendering is still the CSS custom properties
// in src/app/globals.css — keep these two in sync if you change the palette.
// ----------------------------------------------------------------------------
export const theme = {
  base: "#050507",
  base2: "#0b0b10",
  surface: "#111118",
  line: "#18181f",
  ink: "#f5f5f7",
  muted: "#a1a1aa",
  brand: "#5e17eb",
  brandLight: "#7c3aed",
  brandGlow: "#a78bfa",
};

// A single convenience export in case a component wants everything at once.
export const siteConfig = {
  brand,
  about,
  hero,
  services,
  technologies,
  projects,
  timeline,
  socials,
  contact,
  navigation,
  navCta,
  footer,
  seo,
  theme,
};

export default siteConfig;
