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
  tagline: "Independent developer building websites and digital products.",
  // Path to the logo mark, placed in /public. Swap the file to change the mark
  // everywhere it appears (navbar, footer, favicon generation, OG image).
  logo: "/images/logo/veyca-mark.svg",
  // The one official brand color. Every purple in the UI derives from the
  // `--color-brand` CSS token in globals.css, which is set to this value —
  // if you change the brand color, update it there, not here.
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
    "I'm Rafael, an independent developer and the founder of veyca.dev. I build websites, web applications and digital products, from the first clear brief through implementation and release.",
    "I care about useful details: clear structure, readable interfaces, dependable behaviour and code that is straightforward to maintain.",
    "Alongside client work, I develop independent products that let me explore product design, engineering and thoughtful use of AI.",
  ],
  // Short tags describing focus areas / interests, shown as pills under the bio.
  interests: ["Web Development", "Web Applications", "Product Engineering", "AI & Automation"],
  // A one-line personal working philosophy, displayed as a pull-quote.
  philosophy: "Good software is easy to understand, dependable in use and honest about what it does.",
};

// ----------------------------------------------------------------------------
// 3. HERO
// Controls the very first thing a visitor sees. `availability.enabled` lets
// you turn the status pill off entirely (e.g. when fully booked).
// ----------------------------------------------------------------------------
export const hero = {
  eyebrow: "VEYCA.DEV",
  // Keep this short — it's rendered at very large type sizes.
  headline: "Websites and products, made for real use.",
  // Supporting paragraph under the headline. Only mention services that are
  // actually configured in `services` below.
  description:
    "I'm Rafael, an independent developer in Belgium. I design and build websites, web apps and digital products, with clear interfaces and thoughtful engineering from first idea through release.",
  primaryCta: { label: "Explore projects", href: "/projects" },
  secondaryCta: { label: "Start a conversation", href: "/contact" },
  availability: {
    enabled: true,
    label: "Open to selected projects",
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
    title: "Websites",
    description: "Responsive websites with clear content, accessible interactions and a setup that is straightforward to maintain.",
    icon: "Code2",
  },
  {
    title: "Web applications",
    description: "Interactive products with the accounts, data and workflows people need to get things done.",
    icon: "LayoutPanelTop",
  },
  {
    title: "Product engineering",
    description: "Practical product development from a clear first version through implementation and release.",
    icon: "Layers",
  },
  {
    title: "Integrations & automation",
    description: "Useful connections between services and small automations for repetitive tasks.",
    icon: "Zap",
  },
];

// ----------------------------------------------------------------------------
// 5. PROJECTS ("Selected Work")
// This is the most important content block. Add a project by pushing a new
// object into this array — nothing else needs to change. Set `featured: true`
// on up to ~2 projects to give them a larger card in the grid.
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
  liveUrlLabel?: string;
  githubUrl?: string;
  featured?: boolean;
  // Longer-form detail shown in the project detail view.
  detail: {
    overview: string;
    problem: string;
    solution: string;
    role: string;
    outcome: string;
  };
};

// ============================================================================
// PROJECTS ARRAY — SWATCHWELL FEATURED; CURRENT WORK ADDED
// ============================================================================
export const projects: Project[] = [
  {
    slug: "swatchwell",
    title: "Swatchwell",
    description:
      "A wardrobe and personal color styling app that turns the clothes you already own into considered, easy-to-wear outfit ideas.",
    category: "Web & Mobile Application",
    year: "2026",
    image: "/images/projects/swatchwell.jpg",
    technologies: ["TypeScript", "React", "Expo", "Supabase", "Stripe"],
    liveUrl: "https://swatchwell.veyca.dev",
    githubUrl: "https://github.com/rafaelvandewiele/Swatchwell",
    featured: true,
    detail: {
      overview:
        "Swatchwell helps people make more of the clothes they already own. It brings a digital wardrobe together with personal color guidance and outfit suggestions, so getting dressed feels more considered and less like guesswork.",
      problem:
        "Choosing an outfit can take time, and general color advice does not always help someone decide what to wear from their own wardrobe.",
      solution:
        "A digital wardrobe, seasonal color analysis and an outfit engine work together to suggest combinations based on garment colors, personal palette and style preferences.",
      role:
        "Product design and engineering across web and mobile, including the color and outfit engines, account and wardrobe sync, localization and subscription flow.",
      outcome:
        "A cross-platform product with personalized outfit suggestions, color tools and synchronized wardrobe data, currently being prepared for release.",
    },
  },
  {
    slug: "kerpini",
    title: "Kerpini",
    description:
      "An original geography game built around quick map challenges, varied game modes and friendly competition.",
    category: "Web Game",
    year: "2026",
    image: "/images/projects/kerpini-project-card.svg",
    technologies: ["TypeScript", "Vite", "Cloudflare Workers", "Stripe", "Resend"],
    liveUrl: "https://kerpini.xqfqxg8kwn.workers.dev/",
    liveUrlLabel: "Open preview",
    githubUrl: "",
    featured: false,
    detail: {
      overview:
        "Kerpini is a browser-based geography game where players identify places, race against a clock and trace routes on an interactive world map. Its short rounds are designed to be easy to pick up and replay.",
      problem:
        "Static geography quizzes can become repetitive and offer few ways to compare progress or play with friends.",
      solution:
        "Five playable modes, six language options, account-synced progress, and leaderboards for the world, friends and private rooms give players different ways to explore and compete.",
      role:
        "Product design and engineering across gameplay, map interactions, localization, account progress, leaderboards and the Cloudflare Worker backend.",
      outcome:
        "A live preview with five playable modes, six languages, synced player progress and friend or room leaderboards. Premium checkout is restricted to Stripe Test Mode.",
    },
  },
  {
    slug: "submoss",
    title: "Submoss",
    description:
      "A privacy-first subscription tracker for renewal dates, cancellation windows and recurring costs, with no bank connection.",
    category: "Web Application",
    year: "2026",
    image: "/images/projects/submoss-project-card.svg",
    technologies: ["JavaScript", "Cloudflare Workers", "D1", "Resend", "Stripe"],
    liveUrl: "https://submoss.veyca.dev",
    githubUrl: "",
    featured: false,
    detail: {
      overview:
        "Submoss helps households, freelancers and small studios keep their subscriptions in check. People can manage a private list, sync it across signed-in devices, and use reminders and exports without connecting a bank account.",
      problem:
        "Recurring payments are easy to lose track of, and missing a cancellation window can mean paying for another cycle. Many people also do not want to share bank access just to track renewals.",
      solution:
        "An account-based tracker brings subscription costs, monthly and yearly equivalents, cancel-by dates, optional renewal emails and tax-ready exports together in one place.",
      role:
        "Product design and full-stack development, including account flows, subscription tracking, cross-device sync, email reminders and the Cloudflare Worker and D1 backend.",
      outcome:
        "A responsive product live at submoss.veyca.dev, with account-synced subscription tracking and optional renewal reminders, built without bank connections.",
    },
  },
  {
    slug: "deeplens",
    title: "DeepLens",
    description: "An open-source image and video analysis tool that uses local heuristics to assess whether media may be AI-generated.",
    category: "Web Application",
    year: "2026",
    image: "/images/projects/deeplens-logo.svg",
    technologies: ["Python", "JavaScript", "CSS", "HTML"],
    liveUrl: "",
    githubUrl: "https://github.com/rafaelvandewiele/Deeplens",
    featured: false,
    detail: {
      overview: "DeepLens is a free, open-source image and video analysis tool. It runs several heuristic checks locally, without sending media to external APIs.",
      problem: "As generated media becomes easier to share, people need more context before deciding whether an image or video may be AI-generated.",
      solution: "DeepLens analyses media locally and presents heuristic signals as clues to consider, rather than proof of who created it.",
      role: "Product concept, interface design, development and project content.",
      outcome: "A free, open-source prototype for privacy-conscious local media analysis, with results that avoid claiming certainty about authorship.",
    },
  },
  {
    slug: "veyca-dev",
    title: "veyca.dev",
    description: "A personal portfolio and project catalogue for veyca.dev.",
    category: "Web Development",
    year: "2026",
    image: "/images/projects/veyca.dev.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    liveUrl: "https://veyca.dev",
    githubUrl: "",
    featured: false,
    detail: {
      overview:
        "veyca.dev is Rafael's portfolio and independent development studio, bringing project work, case studies and contact information together in one place.",
      problem:
        "A growing set of projects needed a clear home where visitors could understand each product and get in touch without digging through separate links.",
      solution:
        "A responsive, static Next.js site uses a shared design system and a central content file to keep pages consistent and straightforward to update.",
      role: "I designed and built the site, wrote its content, assembled the project case studies and set up its static deployment.",
      outcome: "A live portfolio with responsive pages, project case studies and a direct contact path.",
    },
  },
];

// ----------------------------------------------------------------------------
// 6. TECHNOLOGIES ("Tools I Work With")
// Only list technologies you're actually comfortable with — this list is
// presented as a factual skill set, not marketing copy. `url` is optional
// and links out to the tool's homepage if provided.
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
    year: "2026",
    title: "Submoss",
    description: "Built and launched a subscription tracker for renewals, cancellation dates, account sync and exports.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "Kerpini",
    description: "Developing an original geography game with map-based modes, six languages and friend or room leaderboards.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "Civori",
    description: "Building a Belgian political research assistant for exploring party positions alongside cited public sources.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "Website development",
    description: "Designing and building websites for companies and local businesses.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "Swatchwell",
    description: "Developing a wardrobe app that combines personal color guidance with practical outfit suggestions.",
    type: "milestone",
  },
  {
    year: "2026",
    title: "veyca.dev",
    description: "Launched veyca.dev as a home for independent development work and project case studies.",
    type: "milestone",
  },
  {
    year: "2025",
    title: "JavaScript and more",
    description: "Learned to code in JavaScript, C++ and more.",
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
// Contact details and form destination.
// The form posts to the Cloudflare Pages Function in functions/api/contact.ts.
// Set RESEND_API_KEY, CONTACT_FROM and CONTACT_TO in the Pages environment to
// deliver form submissions. Without mail configuration the UI points visitors
// to the direct email address instead of forwarding submissions elsewhere.
// ----------------------------------------------------------------------------
export const contact = {
  email: "hello@veyca.dev",
  phone: "+32 456 53 87 60",
  location: "Remote — worldwide",
  postalAddress: "Stas de Richellelaan 27, 9820 Merelbeke-Melle, Belgium",
  headline: "Have a project in mind?",
  description: "Let's build something worth talking about.",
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
// footer's legal row until you have real Privacy/Terms pages.
// ----------------------------------------------------------------------------
export const footer = {
  description: "Independent development of websites, web applications and digital products.",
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
  defaultTitle: "Independent Web Developer | Websites & Digital Products | veyca.dev",
  titleTemplate: "%s — veyca.dev",
  description:
    "Rafael is an independent developer in Belgium building websites, web applications and digital products through veyca.dev.",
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
// Re-exported so components/config consumers can read raw color values in
// JS (e.g. for inline SVG gradients) without importing globals.css. The
// source of truth for actual rendering is still the CSS custom properties
// in src/app/globals.css — keep these two in sync if you change the palette.
// ----------------------------------------------------------------------------
export const theme = {
  base: "#050507",
  base2: "#0d0d13",
  surface: "#14141c",
  line: "#252530",
  ink: "#f5f5f7",
  muted: "#b1b1bb",
  brand: "#5e17eb",
  brandLight: "#7c3aed",
  brandGlow: "#b8a5ff",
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