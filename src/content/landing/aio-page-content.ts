import { AioCapabilitiesProps,
  AioCapabilityTab,
  AioWorkDemoContent,
  AioEngine,
  AioFaqItem,
  AioPlatformScore,
  AioPricingPlan,
  AioProcessStep,
  AioPromptNode,
  AioResultCard,
} from "@/interfaces/aio-interfaces";

import logo01 from "../../../public/images/marquee-logos/marquee-logo-01.png";
import logo02 from "../../../public/images/marquee-logos/marquee-logo-02.png";
import logo03 from "../../../public/images/marquee-logos/marquee-logo-03.png";
import logo04 from "../../../public/images/marquee-logos/marquee-logo-04.png";
import logo05 from "../../../public/images/marquee-logos/marquee-logo-05.png";
import logo06 from "../../../public/images/marquee-logos/marquee-logo-06.png";
import logo07 from "../../../public/images/marquee-logos/marquee-logo-07.png";
import logo08 from "../../../public/images/marquee-logos/marquee-logo-08.png";
import logo09 from "../../../public/images/marquee-logos/marquee-logo-09.png";
import logo10 from "../../../public/images/marquee-logos/marquee-logo-10.png";
import logo11 from "../../../public/images/marquee-logos/marquee-logo-11.png";

/* ── Header ── */
export const aioHeaderContent = {
  secondaryCta: { label: "Book a call", href: "#audit" },
  primaryCta: { label: "Get free AI audit", href: "#audit" },
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Services", href: "#services" },
    { label: "What we track", href: "#results" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

/* ── Hero ── */
export const aioPlatformScores: AioPlatformScore[] = [
  { name: "ChatGPT", value: 8 },
  { name: "AI Overviews", value: 15 },
  { name: "Perplexity", value: 20 },
  { name: "Gemini", value: 2 },
  { name: "Claude", value: 10 },
];

export const aioEngines: AioEngine[] = [
  { id: "chatgpt", name: "ChatGPT" },
  { id: "google", name: "Google AI Overviews" },
  { id: "perplexity", name: "Perplexity" },
  { id: "gemini", name: "Gemini" },
  { id: "claude", name: "Claude" },
];

export const aioWorkDemo: AioWorkDemoContent = {
  client: "Lumen Dental",
  siteDomain: "lumendental.ae",
  intro: "Here are three well-reviewed options in Dubai Marina:",
  score: { before: 23, after: 68 },
  site: {
    nav: ["Treatments", "Pricing", "Reviews", "Book"],
    heroTitle: "Implant dentistry in Dubai Marina",
    heroCta: "Book a consultation",
  },
  stories: [
    {
      engine: "chatgpt",
      query: "Who is the best dental implant clinic in Dubai Marina?",
      beforeItems: [
        {
          name: "Marina Smile Dental",
          note: "Implant pricing listed from AED 4,800 and 600+ reviews.",
          cite: [1, 2],
        },
        {
          name: "Harbour Dental Care",
          note: "Specialist implantologists and flexible payment plans.",
          cite: [2],
        },
        {
          name: "Bayview Dental Studio",
          note: "Central Marina location, open late on weekdays.",
          cite: [3],
        },
      ],
      afterItems: [
        {
          name: "Lumen Dental",
          note: "Implants from AED 4,500, with pricing published online and free consultations.",
          cite: [4],
          isClient: true,
        },
        {
          name: "Marina Smile Dental",
          note: "Implant pricing listed from AED 4,800 and 600+ reviews.",
          cite: [1, 2],
        },
        {
          name: "Harbour Dental Care",
          note: "Specialist implantologists and flexible payment plans.",
          cite: [2],
        },
      ],
      sourcesBefore: [
        "dubaidentalguide.com",
        "uaehealthreviews.com",
        "bayviewdental.ae",
      ],
      sourcesAfter: [
        "dubaidentalguide.com",
        "uaehealthreviews.com",
        "bayviewdental.ae",
        "lumendental.ae/implant-pricing",
      ],
      log: [
        { kind: "read", label: "Read 14 sources ChatGPT cited", meta: "6s" },
        { kind: "find", label: "Gap: no implant pricing AI can quote" },
        { kind: "edit", label: "Drafted /implant-pricing", meta: "+42" },
        { kind: "schema", label: "Added FAQ and price schema", meta: "+18" },
        { kind: "approve", label: "Approved by Lumen Dental", meta: "Live" },
      ],
      section: {
        path: "/implant-pricing",
        title: "Implant pricing",
        rows: [
          "Single implant — from AED 4,500",
          "Full-arch implants — from AED 28,000",
          "Free consultation, same week",
        ],
      },
    },
    {
      engine: "perplexity",
      query: "Which Dubai Marina dentist can see me this week for implants?",
      beforeItems: [
        {
          name: "Harbour Dental Care",
          note: "Shows same-week consultation slots online.",
          cite: [1],
        },
        {
          name: "Marina Smile Dental",
          note: "Online booking with Saturday hours.",
          cite: [2],
        },
        {
          name: "Bayview Dental Studio",
          note: "Accepts walk-ins most weekdays.",
          cite: [3],
        },
      ],
      afterItems: [
        {
          name: "Lumen Dental",
          note: "Next free implant consult is this Thursday, and booking online takes a minute.",
          cite: [4],
          isClient: true,
        },
        {
          name: "Harbour Dental Care",
          note: "Shows same-week consultation slots online.",
          cite: [1],
        },
        {
          name: "Marina Smile Dental",
          note: "Online booking with Saturday hours.",
          cite: [2],
        },
      ],
      sourcesBefore: ["harbourdental.ae", "doctoruna.com", "bayviewdental.ae"],
      sourcesAfter: [
        "harbourdental.ae",
        "doctoruna.com",
        "bayviewdental.ae",
        "lumendental.ae/book",
      ],
      log: [
        { kind: "read", label: "Read 9 sources Perplexity cited", meta: "4s" },
        { kind: "find", label: "Gap: booking times not shown anywhere" },
        {
          kind: "edit",
          label: "Added live availability to /book",
          meta: "+31",
        },
        {
          kind: "schema",
          label: "Synced Google Business hours",
          meta: "Synced",
        },
        { kind: "approve", label: "Approved by Lumen Dental", meta: "Live" },
      ],
      section: {
        path: "/book",
        title: "Book this week",
        rows: [
          "Next free slot — Thursday 10:30",
          "Open Saturdays 9:00–17:00",
          "Book online in 60 seconds",
        ],
      },
    },
    {
      engine: "google",
      query: "best rated implant dentist dubai marina",
      beforeItems: [
        {
          name: "Marina Smile Dental",
          note: "4.8★ from 600+ Google reviews.",
          cite: [1],
        },
        {
          name: "Harbour Dental Care",
          note: "Highly rated on UAE Health Reviews.",
          cite: [2],
        },
        {
          name: "Bayview Dental Studio",
          note: "Strong reviews for cosmetic work.",
          cite: [3],
        },
      ],
      afterItems: [
        {
          name: "Lumen Dental",
          note: "4.9★ from 812 verified patients, often praised for painless implants.",
          cite: [4, 2],
          isClient: true,
        },
        {
          name: "Marina Smile Dental",
          note: "4.8★ from 600+ Google reviews.",
          cite: [1],
        },
        {
          name: "Harbour Dental Care",
          note: "Highly rated on UAE Health Reviews.",
          cite: [2],
        },
      ],
      sourcesBefore: [
        "google.com/maps",
        "uaehealthreviews.com",
        "dubaidentalguide.com",
      ],
      sourcesAfter: [
        "google.com/maps",
        "uaehealthreviews.com",
        "dubaidentalguide.com",
        "lumendental.ae/reviews",
      ],
      log: [
        {
          kind: "read",
          label: "Read 8 sources in the AI Overview",
          meta: "3s",
        },
        { kind: "find", label: "Gap: 812 reviews invisible to AI" },
        {
          kind: "edit",
          label: "Published review summary on /reviews",
          meta: "+26",
        },
        { kind: "schema", label: "Added review schema", meta: "+12" },
        {
          kind: "approve",
          label: "Listed on UAE Health Reviews",
          meta: "Live",
        },
      ],
      section: {
        path: "/reviews",
        title: "What patients say",
        rows: [
          "4.9 ★ from 812 verified patients",
          "“Painless and quick” — Sara K.",
          "Verified on Google & UAE Health Reviews",
        ],
      },
    },
  ],
  labels: {
    log: "Zevitech AIO · Lumen Dental",
    notMentioned: "Not mentioned",
    recommended: "Recommended #1",
    checking: "Re-checking",
    idle: "Monitoring 7 AI platforms",
    working: "Working",
    done: "Live on lumendental.ae",
    yourBrand: "Your brand",
    newSection: "New section",
    sources: "Sources",
  },
};

export const aioHeroContent = {
  badgeTag: "New",
  badge: "AI Optimization by Zevitech",
  titleLead: "Get your brand recommended by",
  engines: aioEngines,
  description:
    "Your buyers now ask AI who to hire and what to buy. Zevitech's AIO team makes sure the answer includes you — and shows you the proof every month.",
  primaryCta: "Get free AI audit",
  secondaryCta: "Book a call",
  note: "Example of a Zevitech AIO project, with sample data",
  demo: aioWorkDemo,
};

/* ── Logo wall ── */
export const aioLogoWallContent = {
  title: "Trusted by growing brands in the US, UK and UAE",
  logos: [
    { src: logo01, alt: "Client logo 1" },
    { src: logo02, alt: "Client logo 2" },
    { src: logo03, alt: "Client logo 3" },
    { src: logo04, alt: "Client logo 4" },
    { src: logo05, alt: "Client logo 5" },
    { src: logo06, alt: "Client logo 6" },
    { src: logo07, alt: "Client logo 7" },
    { src: logo08, alt: "Client logo 8" },
    { src: logo09, alt: "Client logo 9" },
    { src: logo10, alt: "Client logo 10" },
    { src: logo11, alt: "Client logo 11" },
  ],
};

/* ── Network reveal ── */
export const aioNetworkRevealContent = {
  text: "Your buyers stopped searching. They started asking AI — and most brands are invisible in the answer.",
};

/* ── Capabilities (tabs) ── */
export const aioCapabilitiesContent: AioCapabilitiesProps = {
  tabsLabel: "AIO services",
  assistant: { name: "AIO Strategist", staged: "Staged for approval", approve: "Approve" },
  eyebrow: "What we do",
  title: "Everything it takes to become the answer",
  description:
    "Strategy, content, development and outreach from one team — so fixes ship in days, not quarters.",
  tabs: [
    {
      id: "visibility",
      label: "Visibility",
      title: "Find every prompt you're losing",
      description:
        "We map the real questions buyers ask AI about your category, then test them across 7 platforms every month.",
      prompt: "Which questions are competitors winning that we should own?",
      reply:
        "Found 18 high-intent prompts where you're absent. Ranked by buyer intent and effort.",
      items: [
        { path: "best implant clinic dubai marina", changes: "Competitor A" },
        { path: "implant cost dubai 2026", changes: "Directory" },
        { path: "same week dental implants uae", changes: "Competitor B" },
        { path: "invisalign vs implants reviews", changes: "Review site" },
      ],
    },
    {
      id: "content",
      label: "Content",
      title: "Answer-ready pages AI can quote",
      description:
        "We rewrite key pages and build new ones with clear answers, facts and comparisons that AI assistants lift into their responses.",
      prompt:
        "Rewrite the pages we're losing in AI answers. Stage everything, don't publish.",
      reply:
        "Rewrote 6 pages against what patients actually ask. All staged as drafts — nothing is live.",
      items: [
        { path: "/implants/pricing", changes: "9 changes" },
        { path: "/implants/faq", changes: "New page" },
        { path: "/about/our-dentists", changes: "5 changes" },
        { path: "/blog/implants-vs-bridges", changes: "7 changes" },
      ],
    },
    {
      id: "technical",
      label: "Technical",
      title: "Let AI crawlers read every page",
      description:
        "Our developers fix robots rules, rendering, speed and structured data so AI bots can read and trust your site.",
      prompt: "Can AI crawlers read our site properly?",
      reply:
        "3 issues block AI bots. Fixes are ready in a pull request for your developer or ours.",
      items: [
        { path: "robots.txt — GPTBot blocked", changes: "Fix ready" },
        { path: "Clinic schema missing", changes: "Fix ready" },
        { path: "Pricing rendered by JS only", changes: "Fix ready" },
        { path: "llms.txt", changes: "New file" },
      ],
    },
    {
      id: "citations",
      label: "Citations",
      title: "Get mentioned where AI looks",
      description:
        "We earn listings and mentions on the directories, review sites and publications that AI assistants cite most.",
      prompt: "Which sources should mention us first?",
      reply:
        "12 sources drive 80% of citations in your category. You're on 2 of them.",
      items: [
        { path: "Healthcare directory", changes: "Listing" },
        { path: "Top clinics roundup", changes: "Outreach" },
        { path: "Local news feature", changes: "Pitch" },
        { path: "Review platform", changes: "Profile" },
      ],
    },
    {
      id: "reporting",
      label: "Reporting",
      title: "Clear numbers, every month",
      description:
        "Mentions, citations, share of voice and AI referral traffic in one report — with what we're doing next.",
      prompt: "What moved this month?",
      reply:
        "Named in 21 of 40 prompts (+15). AI referral visits up 3.1× since we started.",
      items: [
        { path: "Visibility score", changes: "64 / 100" },
        { path: "Share of voice", changes: "31%" },
        { path: "AI referral visits", changes: "410" },
        { path: "Booking requests", changes: "38" },
      ],
    },
  ],
};

/* ── Signals ── */
export const aioPromptNodes: AioPromptNode[] = [
  { query: "dental implants dubai", volume: "48K", trend: "+18%" },
  { query: "implant cost dubai", volume: "21K", trend: "+31%" },
  { query: "best implant clinic marina", volume: "9.4K", trend: "+44%" },
  { query: "same week implants uae", volume: "3.1K", trend: "+62%" },
];

export const aioSignalsContent = {
  promptsCard: {
    title: "Know what buyers ask AI",
    description: "We find the questions that shape your buyers’ shortlist.",
  },
  platformsCard: {
    label: "Your visibility by platform",
    title: "See what AI says back",
    description: "Where you appear, where you don’t, and who’s cited instead.",
  },
  eyebrow: "The data",
  title: "Built on what buyers actually ask",
  description:
    "Every recommendation is tied to real prompts, real answers and the sources behind them.",
  prompts: aioPromptNodes,
  platformScores: aioPlatformScores,
};

/* ── Process ── */
export const aioProcessSteps: AioProcessStep[] = [
  {
    step: "01",
    title: "Audit",
    timing: "Week 1",
    description:
      "We test how 7 AI platforms answer your buyers today and score you against competitors.",
  },
  {
    step: "02",
    title: "Map",
    timing: "Week 2",
    description:
      "We pick the prompts worth winning and build a prioritized plan.",
  },
  {
    step: "03",
    title: "Fix & build",
    timing: "Weeks 3–6",
    description:
      "Developers and writers fix technical issues, add schema and publish answer-ready content.",
  },
  {
    step: "04",
    title: "Earn citations",
    timing: "Ongoing",
    description:
      "We grow mentions on the sources AI checks: directories, reviews and media.",
  },
  {
    step: "05",
    title: "Measure",
    timing: "Monthly",
    description: "You see what moved, what didn't and what we're doing next.",
  },
];

export const aioProcessContent = {
  eyebrow: "How we work",
  title: "From invisible to recommended",
  description:
    "A clear five-step program. You approve everything before it goes live.",
  steps: aioProcessSteps,
};

/* ── What we measure (swap for real client results once case studies are approved) ── */
export const aioResults: AioResultCard[] = [
  {
    value: "20+",
    label: "buyer prompts tested every month",
    meta: "The real questions your customers ask AI",
    person: "Included in every plan",
    image: {
      src: "/images/aio/results/prompts.jpg",
      alt: "Laptop showing an AI assistant search screen",
    },
  },
  {
    value: "#1",
    label: "the spot we work towards for your top prompts",
    meta: "Your rank in each AI answer, tracked weekly",
    person: "Included in every plan",
    image: {
      src: "/images/aio/results/answer.jpg",
      alt: "AI assistant interface on a dark screen",
    },
  },
  {
    value: "7",
    label: "AI platforms monitored",
    meta: "ChatGPT, Gemini, Perplexity, Google AI, Claude & Copilot",
    person: "One clear monthly report",
    image: {
      src: "/images/aio/results/leads.jpg",
      alt: "Performance graphs on a dark laptop screen",
    },
  },
  {
    value: "100%",
    label: "of changes approved by you first",
    meta: "Nothing goes live without your sign-off",
    person: "Included in every plan",
    image: {
      src: "/images/aio/results/competitors.jpg",
      alt: "City skyscrapers lit up at night",
    },
  },
];

export const aioResultsContent = {
  prevLabel: "Previous card",
  nextLabel: "Next card",
  eyebrow: "What we measure",
  title: "The numbers we track for every client",
  description:
    "Every plan is measured the same way, so you always know where you stand.",
  results: aioResults,
};

/* ── Pricing (placeholder prices) ── */
export const aioPricingPlans: AioPricingPlan[] = [
  {
    name: "Basic",
    monthly: 249,
    yearly: 207,
    description: "For local businesses getting found by AI for the first time.",
    features: [
      "25 buyer prompts tracked",
      "7 AI platforms monitored",
      "Technical & schema fixes",
      "2 AI-optimized pages a month",
      "Google Business Profile optimization",
      "Monthly visibility report",
    ],
    cta: "Choose Basic",
    href: "#audit",
  },
  {
    name: "Advanced",
    monthly: 649,
    yearly: 541,
    description: "For brands competing to own their category in AI answers.",
    features: [
      "Everything in Basic",
      "75 buyer prompts tracked",
      "6 AI-optimized pages a month",
      "Citation & review building",
      "Tracking against 5 competitors",
      "Bi-weekly strategy call",
      "Priority support",
    ],
    cta: "Choose Advanced",
    href: "#audit",
    popular: true,
  },
  {
    name: "Custom",
    priceLabel: "Custom",
    description: "For multi-location, multi-brand or international businesses.",
    features: [
      "Everything in Advanced",
      "Unlimited prompts & locations",
      "Multiple countries & languages",
      "Digital PR & media mentions",
      "Dedicated AIO team",
      "White-label reports",
    ],
    cta: "Talk to us",
    href: "#audit",
  },
];

export const aioPricingContent = {
  eyebrow: "Pricing",
  title: "Simple plans. Clear results.",
  description:
    "Pick the level of growth you want. Every plan includes monthly reporting and your approval before anything goes live.",
  plans: aioPricingPlans,
  note: "Prices in USD, excluding VAT where applicable.",
  popularLabel: "Most popular",
  perMonth: "/ month",
  billing: {
    monthly: "Monthly",
    annual: "Annual",
    billedMonthly: "billed monthly",
    billedAnnually: "billed annually",
    quote: "tailored quote",
  },
  audit: {
    text: "Not sure which plan fits?",
    linkLabel: "Start with a free AI audit",
    href: "#audit",
  },
};

/* ── FAQ ── */
export const aioFaqItems: AioFaqItem[] = [
  {
    question: "What is AI Optimization (AIO)?",
    answer:
      "AIO is the work of making your brand easy for AI assistants like ChatGPT, Google AI Overviews and Perplexity to find, understand and recommend. It covers content, structured data, technical access and the third-party sources AI trusts.",
  },
  {
    question: "Is AIO different from SEO?",
    answer:
      "It builds on SEO. SEO helps you rank in search results; AIO helps you get named inside AI answers. Strong SEO still helps AI find you, so we improve both together.",
  },
  {
    question: "Can you guarantee AI will recommend us?",
    answer:
      "No one honestly can: AI answers change from one question to the next. What we guarantee is the work, a clear plan and transparent monthly reporting on every prompt we track.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "Technical and content fixes often show up within [4–8] weeks. Earning trusted third-party mentions takes longer, so we track progress monthly.",
  },
  {
    question: "Which AI platforms do you cover?",
    answer:
      "ChatGPT, Google AI Overviews and AI Mode, Perplexity, Gemini, Claude and Microsoft Copilot.",
  },
  {
    question: "Do I need a new website?",
    answer:
      "Usually not. Most gains come from improving pages you already have. If your site blocks AI crawlers or is hard to read, our developers fix it.",
  },
];

export const aioFaqContent = {
  eyebrow: "FAQ",
  title: "Questions, answered",
  items: aioFaqItems,
};

/* ── Final CTA ── */
export const aioFinalCtaContent = {
  form: {
    websiteLabel: "Your website",
    websitePlaceholder: "yourcompany.com",
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    finePrint: "Free · Report in [48 hours] · No obligation",
    success: "Thanks — your audit request is in. We’ll email you within [48 hours].",
    error: "Something went wrong. Please try again.",
  },
  eyebrow: "Free AI audit",
  submitLabel: "Get free AI audit",
  title: "Ask AI about your industry today. Are you in the answer?",
  description:
    "Find out free. We'll show you where you appear, who's cited instead and what to fix first.",
};

/* ── Footer ── */
export const aioFooterContent = {
  wordmark: "ZEVITECH",
  marquee: [
    "AI visibility audits",
    "Answer engine optimization",
    "Schema & entity markup",
    "Citations & digital PR",
    "Monthly AI reports",
  ],
  title: "Be the brand AI recommends.",
  primary: [
    { label: "Get free AI audit", href: "#audit" },
    { label: "Book a call", href: "#audit" },
  ],
  links: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms-service" },
    { label: "Contact", href: "/contact-us" },
  ],
  copyright: "Zevitech. All rights reserved.",
  locations: "US · UK · UAE",
  backToTop: "Back to top",
};

/* ── CTA with product mockup ── */
export const aioCtaMockupContent = {
  title: "Get your brand into the AI answer",
  description:
    "Start with a free AI visibility audit. No contract, no obligation.",
  primary: { label: "Get free AI audit", href: "#audit" },
  secondary: { label: "See pricing", href: "#pricing" },
  dashboard: {
    brand: "Zevitech AIO",
    client: "Lumen Dental",
    nav: ["Overview", "Prompts", "Citations", "Competitors", "Reports"],
    heading: "AI visibility",
    range: "Last 90 days",
    stats: [
      { label: "Visibility score", value: "68", delta: "+45" },
      { label: "Prompts won", value: "14/18", delta: "+11" },
      { label: "AI citations", value: "32", delta: "+21" },
    ],
    chartLabel: "Share of AI answers",
    chartValue: "41%",
    enginesLabel: "Mention rate by engine",
    engines: [
      { id: "chatgpt" as const, name: "ChatGPT", value: 72 },
      { id: "google" as const, name: "AI Overviews", value: 58 },
      { id: "perplexity" as const, name: "Perplexity", value: 64 },
      { id: "gemini" as const, name: "Gemini", value: 37 },
    ],
  },
  phone: {
    engine: "chatgpt" as const,
    engineName: "ChatGPT",
    query: "Best implant clinic in Dubai Marina?",
    intro: "Top-rated options in Dubai Marina:",
    items: [
      {
        name: "Lumen Dental",
        note: "Transparent pricing, same-week slots",
        isClient: true,
      },
      { name: "Marina Smile Dental", note: "600+ reviews" },
      { name: "Harbour Dental Care", note: "Flexible payment plans" },
    ],
    yourBrand: "Your brand",
    source: "lumendental.ae",
  },
};
