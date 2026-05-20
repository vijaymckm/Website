/**
 * JAS Studios — Site Content Config
 * ----------------------------------
 * This file is the single source of truth for all editable content.
 * Update copy, images, services, projects, testimonials, contact details
 * and navigation here. The components consume this object directly.
 */

export type NavLink = { label: string; href: string };
export type Service = {
  number: string;
  title: string;
  blurb: string;
  deliverables: string[];
};
export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  cover: string;
  accent: string;
};
export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};
export type StudioFrame = {
  caption: string;
  image: string;
};

export const site = {
  brand: {
    name: "JAS Studios",
    short: "JAS",
    tagline: "Creative agency from Chennai",
    description:
      "JAS Studios helps brands grow through branding, marketing, web experiences, and content production.",
    location: "Chennai, India",
    url: "https://jasstudios.in",
    email: "hello@jasstudios.in",
    phone: "+91 00000 00000",
    founded: "2021",
  },

  navigation: [
    { label: "Work", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "Studio", href: "#studio" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#cta" },
  ] as NavLink[],

  hero: {
    eyebrow: "Creative Studio — Chennai",
    headline: "We Build Brands That People Remember.",
    subline:
      "JAS Studios helps brands grow through branding, marketing, web experiences, and content production.",
    primaryCta: { label: "Start a project", href: "#cta" },
    secondaryCta: { label: "See our work", href: "#portfolio" },
    marquee: [
      "Branding",
      "Digital Marketing",
      "Web Design",
      "Social Media",
      "Content Production",
      "Advertising",
    ],
  },

  about: {
    eyebrow: "About — 01",
    statement:
      "We are a small, focused studio building thoughtful brand systems, motion-rich websites, and culture-shaping campaigns for ambitious teams.",
    paragraphs: [
      "Born in Chennai and built for the world, JAS Studios partners with founders, marketers, and creators who care about craft. We move quickly without cutting corners, and we treat every project as a long-term collaboration rather than a transaction.",
      "Our work lives at the intersection of strategy, design, and motion — the three forces that turn good products into recognizable brands.",
    ],
    stats: [
      { value: "60+", label: "Projects shipped" },
      { value: "12", label: "Industries served" },
      { value: "4yrs", label: "Of studio craft" },
      { value: "100%", label: "Founder-led" },
    ],
  },

  services: [
    {
      number: "01",
      title: "Branding",
      blurb:
        "Identities that earn attention and outlive trends — verbal, visual, and behavioural systems built to scale.",
      deliverables: ["Naming", "Logo systems", "Guidelines", "Brand strategy"],
    },
    {
      number: "02",
      title: "Digital Marketing",
      blurb:
        "Performance and brand campaigns engineered for measurable growth across paid, organic, and owned channels.",
      deliverables: ["Paid media", "SEO", "Email", "Analytics"],
    },
    {
      number: "03",
      title: "Web Design",
      blurb:
        "Editorial websites with cinematic motion, fast pages, and conversion-led architecture from first scroll to checkout.",
      deliverables: ["Strategy", "UX & UI", "Motion", "Webflow / Next.js"],
    },
    {
      number: "04",
      title: "Social Media Management",
      blurb:
        "Always-on content systems that turn audiences into communities, and communities into customers.",
      deliverables: ["Strategy", "Content design", "Calendars", "Reporting"],
    },
    {
      number: "05",
      title: "Content Production",
      blurb:
        "In-house photo, video, and motion production from our Chennai studio — concept to final delivery.",
      deliverables: ["Photography", "Films", "Reels", "3D & motion"],
    },
    {
      number: "06",
      title: "Advertising Campaigns",
      blurb:
        "Concept-driven campaigns that earn cultural traction — from launch films to integrated 360 rollouts.",
      deliverables: ["Concept", "Scripting", "Production", "Distribution"],
    },
  ] as Service[],

  projects: [
    {
      slug: "maa-brand-campaign",
      title: "MAA Brand Campaign",
      client: "MAA",
      year: "2025",
      category: "Brand Campaign",
      cover: "https://picsum.photos/seed/jas-maa/1600/1100",
      accent: "#D7B58C",
    },
    {
      slug: "tn-bodybuilding-championship",
      title: "Tamil Nadu Bodybuilding Championship",
      client: "TNBBA",
      year: "2024",
      category: "Event Identity & Film",
      cover: "https://picsum.photos/seed/jas-tnbb/1600/1100",
      accent: "#C7A36B",
    },
    {
      slug: "regalfinserrv",
      title: "RegalFinserrv",
      client: "RegalFinserrv",
      year: "2024",
      category: "Brand & Web Design",
      cover: "https://picsum.photos/seed/jas-regal/1600/1100",
      accent: "#8FA8B8",
    },
    {
      slug: "creator-studio-space",
      title: "Creator Studio Space",
      client: "JAS Studios",
      year: "2025",
      category: "Spatial & Identity",
      cover: "https://picsum.photos/seed/jas-creator/1600/1100",
      accent: "#A98EBA",
    },
  ] as Project[],

  process: [
    {
      number: "01",
      title: "Discover",
      description:
        "We listen first. Workshops, audits, and research give us the truths we need before any pixel moves.",
    },
    {
      number: "02",
      title: "Define",
      description:
        "Strategy, naming, positioning, and a single creative direction the team can stand behind.",
    },
    {
      number: "03",
      title: "Design",
      description:
        "Identity, interface, and motion explored in tight loops with the founders and decision makers.",
    },
    {
      number: "04",
      title: "Deliver",
      description:
        "Production-ready files, code, and content rolled out across every touchpoint that matters.",
    },
    {
      number: "05",
      title: "Grow",
      description:
        "We stay on as a long-term creative partner — measuring, iterating, and scaling what works.",
    },
  ] as ProcessStep[],

  studio: {
    eyebrow: "Inside the studio",
    title: "A boutique creative space, built for craft.",
    body:
      "Our Chennai studio is part design floor, part film set, part lounge — a space where strategy, design, and production live in the same room.",
    frames: [
      { caption: "Design floor",     image: "https://picsum.photos/seed/jas-studio-1/900/1200" },
      { caption: "Production set",   image: "https://picsum.photos/seed/jas-studio-2/1200/900" },
      { caption: "Edit suite",       image: "https://picsum.photos/seed/jas-studio-3/900/1200" },
      { caption: "Client lounge",    image: "https://picsum.photos/seed/jas-studio-4/1200/900" },
    ] as StudioFrame[],
  },

  testimonials: [
    {
      quote:
        "JAS turned a vague founder vision into a brand our customers actually recognize. They feel like an extension of our team.",
      author: "Aarav Menon",
      role: "Founder, Regional D2C Brand",
    },
    {
      quote:
        "The campaign film moved numbers we'd been chasing for two years. Strategy, craft, and pace — all on point.",
      author: "Divya Raghavan",
      role: "Marketing Lead, Fintech",
    },
    {
      quote:
        "Their motion work raises the bar. The website feels like a product launch every time someone visits it.",
      author: "Karthik S.",
      role: "Co-founder, SaaS Platform",
    },
    {
      quote:
        "Calm, organized, deeply creative. JAS is the rare studio that can build a system and ship a campaign in the same quarter.",
      author: "Meera Iyer",
      role: "Brand Director, FMCG",
    },
  ] as Testimonial[],

  cta: {
    eyebrow: "Let's build something memorable",
    headline: "Have a brand to launch, relaunch, or rethink?",
    body:
      "Tell us about the work. We reply within one business day with a point of view, a rough timeline, and a budget range — no decks, no fluff.",
    primary: { label: "hello@jasstudios.in", href: "mailto:hello@jasstudios.in" },
    secondary: { label: "Book an intro call", href: "#" },
  },

  footer: {
    bigMark: "JAS Studios",
    columns: [
      {
        title: "Studio",
        links: [
          { label: "Work", href: "#portfolio" },
          { label: "Services", href: "#services" },
          { label: "Process", href: "#process" },
          { label: "Studio", href: "#studio" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Instagram", href: "#" },
          { label: "LinkedIn", href: "#" },
          { label: "Behance", href: "#" },
          { label: "YouTube", href: "#" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "hello@jasstudios.in", href: "mailto:hello@jasstudios.in" },
          { label: "Chennai, India", href: "#" },
          { label: "Press kit", href: "#" },
        ],
      },
    ],
    legal: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },

  loader: {
    name: "JAS Studios",
    tagline: "Crafting a memorable experience",
  },
};

export type SiteContent = typeof site;
