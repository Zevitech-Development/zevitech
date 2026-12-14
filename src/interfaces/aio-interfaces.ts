import { StaticImageData } from "next/image";

export type AioEngineId = "chatgpt" | "google" | "perplexity" | "gemini" | "claude";

export interface AioEngine {
  id: AioEngineId;
  name: string;
}

export type AioLogKind = "read" | "find" | "edit" | "schema" | "approve";

export interface AioWorkLogStep {
  kind: AioLogKind;
  label: string;
  meta?: string;
}

export interface AioAnswerItem {
  name: string;
  note: string;
  cite: number[];
  isClient?: boolean;
}

export interface AioWorkStory {
  engine: AioEngineId;
  query: string;
  beforeItems: AioAnswerItem[];
  afterItems: AioAnswerItem[];
  sourcesBefore: string[];
  sourcesAfter: string[];
  log: AioWorkLogStep[];
  section: { path: string; title: string; rows: string[] };
}

export interface AioWorkDemoContent {
  client: string;
  siteDomain: string;
  intro: string;
  score: { before: number; after: number };
  site: { nav: string[]; heroTitle: string; heroCta: string };
  stories: AioWorkStory[];
  labels: {
    log: string;
    notMentioned: string;
    recommended: string;
    checking: string;
    idle: string;
    working: string;
    done: string;
    yourBrand: string;
    newSection: string;
    sources: string;
  };
}

export interface AioWorkDemoProps {
  engines: AioEngine[];
  content: AioWorkDemoContent;
}

export interface AioDemoPanelProps {
  title: React.ReactNode;
  meta?: React.ReactNode;
  active: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

export interface AioEngineLogoProps {
  id: AioEngineId;
  className?: string;
}

export interface AioPlatformScore {
  name: string;
  value: number;
}

export interface AioStagedItem {
  path: string;
  changes: string;
}

export interface AioCapabilityTab {
  id: string;
  label: string;
  title: string;
  description: string;
  prompt: string;
  reply: string;
  items: AioStagedItem[];
}

export interface AioPromptNode {
  query: string;
  volume: string;
  trend: string;
}

export interface AioProcessStep {
  step: string;
  title: string;
  timing: string;
  description: string;
}

export interface AioResultCard {
  value: string;
  label: string;
  meta: string;
  person: string;
  /** Industry mood image shown behind the card. */
  image?: { src: string; alt: string };
}

export interface AioPricingPlan {
  name: string;
  /** Monthly price in USD; leave out for a quote-only plan. */
  monthly?: number;
  /** Per-month price when billed annually. */
  yearly?: number;
  /** Shown instead of a number for quote-only plans. */
  priceLabel?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  popular?: boolean;
}

export interface AioFaqItem {
  question: string;
  answer: string;
}

export interface AioSectionHeadProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export interface AioHeroProps {
  badgeTag: string;
  badge: string;
  titleLead: string;
  engines: AioEngine[];
  description: string;
  primaryCta: string;
  secondaryCta: string;
  note: string;
  demo: AioWorkDemoContent;
}

export interface AioLogoWallProps {
  title: string;
  logos: { src: StaticImageData; alt: string }[];
}

export interface AioNetworkRevealProps {
  text: string;
}

export interface AioCapabilitiesProps {
  eyebrow: string;
  title: string;
  description: string;
  tabs: AioCapabilityTab[];
  tabsLabel: string;
  assistant: { name: string; staged: string; approve: string };
}

export interface AioSignalsProps {
  eyebrow: string;
  title: string;
  description: string;
  prompts: AioPromptNode[];
  platformScores: AioPlatformScore[];
  promptsCard: { title: string; description: string };
  platformsCard: { label: string; title: string; description: string };
}

export interface AioProcessProps {
  eyebrow: string;
  title: string;
  description: string;
  steps: AioProcessStep[];
}

export interface AioResultsProps {
  eyebrow: string;
  title: string;
  description: string;
  results: AioResultCard[];
  prevLabel: string;
  nextLabel: string;
}

export interface AioPricingProps {
  eyebrow: string;
  title: string;
  description: string;
  plans: AioPricingPlan[];
  note: string;
  popularLabel: string;
  perMonth: string;
  billing: { monthly: string; annual: string; billedMonthly: string; billedAnnually: string; quote: string };
  audit: { text: string; linkLabel: string; href: string };
}

export interface AioFaqProps {
  eyebrow: string;
  title: string;
  items: AioFaqItem[];
}

export interface AioFinalCtaProps {
  eyebrow: string;
  submitLabel: string;
  title: string;
  description: string;
  form: {
    websiteLabel: string;
    websitePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    finePrint: string;
    success: string;
    error: string;
  };
}

export interface AioHeaderProps {
  secondaryCta: { label: string; href: string };
  primaryCta: { label: string; href: string };
  links: { label: string; href: string }[];
}


export interface AioFooterProps {
  wordmark: string;
  marquee: string[];
  title: string;
  primary: { label: string; href: string }[];
  links: { label: string; href: string }[];
  copyright: string;
  locations: string;
  backToTop: string;
}

export interface AioCtaMockupProps {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  dashboard: {
    brand: string;
    client: string;
    nav: string[];
    heading: string;
    range: string;
    stats: { label: string; value: string; delta: string }[];
    chartLabel: string;
    chartValue: string;
    engines: { id: AioEngineId; name: string; value: number }[];
    enginesLabel: string;
  };
  phone: {
    engine: AioEngineId;
    engineName: string;
    query: string;
    intro: string;
    items: { name: string; note: string; isClient?: boolean }[];
    yourBrand: string;
    source: string;
  };
}
