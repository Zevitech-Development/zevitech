import { ReactNode } from "react";

import { StaticImageData } from "next/image";

export interface ShopifyLpLink {
  label: string;
  href: string;
}

export interface ShopifyLpHeaderProps {
  logoAlt: string;
  phone: ShopifyLpLink;
  chatLabel: string;
  cta: ShopifyLpLink;
}

export interface ShopifyLpStoreShot {
  name: string;
  image: StaticImageData;
}

export interface ShopifyLpHeroProps {
  eyebrow: string;
  titleLine1: string;
  titleLine2Lead: string;
  rotatingWords: string[];
  titleLine2End: string;
  description: string;
  primaryCta: string;
  secondaryCta: ShopifyLpLink;
  formNote: string;
  orbit: ShopifyLpOrbitProps;
}

export type ShopifyLpOrbitTone =
  "green" | "violet" | "orange" | "blue" | "pink" | "teal";

export interface ShopifyLpOrbitFeature {
  label: string;
  hint: string;
  icon: ShopifyLpIconName;
  tone: ShopifyLpOrbitTone;
}

export interface ShopifyLpOrbitNote {
  title: string[];
  text: string[];
}

export interface ShopifyLpOrbitProps {
  label: string;
  subject: StaticImageData;
  features: ShopifyLpOrbitFeature[];
  tiles: ShopifyLpStoreShot[];
  leftNote: ShopifyLpOrbitNote;
  rightNote: ShopifyLpOrbitNote;
  noteStores: ShopifyLpStoreShot[];
  badge: string;
  cornerLeft: string[];
  cornerRight: string[];
}

export interface ShopifyLpOrbitDecorProps {
  orbit: ShopifyLpOrbitProps;
}

export interface ShopifyLpRotatingWordProps {
  words: string[];
}

export type ShopifyLpIconName =
  | "arrow-right-left"
  | "boxes"
  | "calendar-days"
  | "calendar-range"
  | "clock"
  | "credit-card"
  | "gauge"
  | "globe"
  | "heart-pulse"
  | "mail"
  | "package"
  | "paintbrush"
  | "palette"
  | "paw-print"
  | "puzzle"
  | "repeat"
  | "search"
  | "shirt"
  | "smartphone"
  | "sofa"
  | "sparkles"
  | "star"
  | "store"
  | "upload"
  | "utensils-crossed"
  | "zap";

export interface ShopifyLpOption {
  value: string;
  label: string;
  hint?: string;
  icon?: ShopifyLpIconName;
}

export interface ShopifyLpFormStep {
  title: string;
  description: string;
  options: ShopifyLpOption[];
}

export interface ShopifyLpFormCopy {
  dialogTitle: string;
  dialogDescription: string;
  closeLabel: string;
  stepLabel: string;
  doneLabel: string;
  percentLabel: string;
  back: string;
  next: string;
  skipLabel: string;
  selectedPackage: string;
  need: ShopifyLpFormStep;
  business: ShopifyLpFormStep & {
    sizeLabel: string;
    sizeOptions: ShopifyLpOption[];
    urlLabel: string;
    urlOptional: string;
    urlPlaceholder: string;
  };
  features: ShopifyLpFormStep;
  budget: ShopifyLpFormStep;
  timeline: ShopifyLpFormStep;
  contact: {
    title: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phoneOptional: string;
    phonePlaceholder: string;
    whatsappLabel: string;
    submitLabel: string;
    submittingLabel: string;
    finePrint: string;
    error: string;
  };
  done: {
    title: string;
    thanks: string;
    description: string;
    summaryTitle: string;
    summaryLabels: {
      need: string;
      business: string;
      size: string;
      features: string;
      budget: string;
      timeline: string;
    };
    recommendedLabel: string;
    recommendations: Record<string, string>;
    fallbackRecommendation: string;
    nextStepsTitle: string;
    nextSteps: { title: string; text: string }[];
    callLabel: string;
    chatLabel: string;
  };
}

export interface ShopifyProjectFormProps {
  copy: ShopifyLpFormCopy;
  phoneHref: string;
}

export interface ShopifyFormChoiceProps {
  option: ShopifyLpOption;
  selected: boolean;
  multi?: boolean;
  compact?: boolean;
  onSelect: () => void;
}

export interface ShopifyFormErrorProps {
  id: string;
  message?: string;
}

export interface ShopifyLpFactsProps {
  facts: string[];
}

export interface ShopifyLpCaseStudy {
  name: string;
  category: string;
  description: string;
  image: StaticImageData;
  built: string[];
}

export interface ShopifyLpPortfolioShot {
  name: string;
  niche: string;
  image: StaticImageData;
  /** A full-length homepage capture that scrolls on hover. */
  fullPage?: boolean;
}

export interface ShopifyLpPortfolioProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  builtLabel: string;
  ctaLabel: string;
  items: ShopifyLpCaseStudy[];
  moreTitle: string;
  more: ShopifyLpPortfolioShot[];
}

export interface ShopifyLpNumberedItem {
  title: string;
  description: string;
}

export interface ShopifyLpSectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Second part of the title, in light italic accent colour. */
  titleAccent?: string;
  description?: string;
  layout?: "split" | "stack" | "center";
  /** White text, for sections on the blue background. */
  onAccent?: boolean;
  /** Extra content beside the heading (a switch or a button). */
  aside?: ReactNode;
  className?: string;
}

export type ShopifyLpProblemVisual = "speed" | "brand" | "checkout";

export interface ShopifyLpProblem {
  visual: ShopifyLpProblemVisual;
  image: StaticImageData;
  imageAlt: string;
  /** Short labels shown on the photo for each state. */
  problemTag: string;
  fixTag: string;
  title: string;
  description: string;
  fixTitle: string;
  fixDescription: string;
}

export interface ShopifyLpProblemsProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  /** Labels for the "problem / fix" switch. */
  problemLabel: string;
  fixLabel: string;
  items: ShopifyLpProblem[];
}

export type ShopifyLpServiceVisual =
  "design" | "setup" | "theme" | "migration" | "speed" | "apps";

export interface ShopifyLpService {
  visual: ShopifyLpServiceVisual;
  icon: ShopifyLpIconName;
  title: string;
  description: string;
  /** Small labels drawn inside the tile (checklist rows, platforms, apps). */
  chips?: string[];
  /** Photo for the smaller tiles; the design tile uses designImage. */
  image?: StaticImageData;
  imageAlt?: string;
}

export interface ShopifyLpServicesProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  /** Store screenshot shown in the large design tile. */
  designImage: StaticImageData;
  designImageAlt: string;
  migrationTarget: string;
  items: ShopifyLpService[];
}

export interface ShopifyLpProcessStep extends ShopifyLpNumberedItem {
  when: string;
  deliverable: string;
}

export interface ShopifyLpProcessProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  deliverableLabel: string;
  steps: ShopifyLpProcessStep[];
}

export interface ShopifyLpPlan {
  /** Key used by the comparison table. */
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  featured: boolean;
}

/** true = included, false = not included, string = included with a value. */
export type ShopifyLpPlanValue = boolean | string;

export interface ShopifyLpComparisonRow {
  name: string;
  values: Record<string, ShopifyLpPlanValue>;
}

export interface ShopifyLpComparisonGroup {
  title: string;
  rows: ShopifyLpComparisonRow[];
}

export interface ShopifyLpPricingProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  featuredBadge: string;
  choosePrefix: string;
  plans: ShopifyLpPlan[];
  reassurance: string[];
  compareOpenLabel: string;
  compareCloseLabel: string;
  compareFeatureLabel: string;
  included: string;
  notIncluded: string;
  comparison: ShopifyLpComparisonGroup[];
  custom: {
    title: string;
    description: string;
    cta: string;
    packageName: string;
  };
  faqPrompt: string;
  faqLink: string;
}

export interface ShopifyLpReview {
  name: string;
  /** Second line under the name; falls back to the section's clientLabel. */
  store?: string;
  quote: string;
  avatar: StaticImageData;
}

export interface ShopifyLpReviewsProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  clientLabel: string;
  items: ShopifyLpReview[];
}

export interface ShopifyLpGuaranteesProps {
  items: ShopifyLpNumberedItem[];
}

export interface ShopifyLpFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ShopifyLpFaqProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  items: ShopifyLpFaqItem[];
}

export interface ShopifyLpMobileBarProps {
  call: ShopifyLpLink;
  cta: ShopifyLpLink;
}

export interface ShopifyLpPackageContextValue {
  selectedPackage: string;
  choosePackage: (name: string) => void;
  isFormOpen: boolean;
  openForm: (source: string) => void;
  setFormOpen: (open: boolean) => void;
}

export interface ShopifyLpRibbonProps {
  label: string;
  services: string[];
  niches: string[];
}

export interface ShopifyLpVideoTestimonial {
  /** Used as the React key and video title. */
  id: string;
  name?: string;
  role: string;
  /** Shown as text when there is no logo. */
  company?: string;
  logo?: StaticImageData;
  quote: string;
  /** Video file in /public or a CDN URL. Leave empty until the video is ready. */
  videoSrc?: string;
  poster?: StaticImageData;
}

export interface ShopifyLpVideoPlayerLabels {
  play: string;
  pause: string;
  mute: string;
  unmute: string;
  fullscreen: string;
  seek: string;
  comingSoon: string;
}

export interface ShopifyLpVideoTestimonialsProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  labels: ShopifyLpVideoPlayerLabels;
  items: ShopifyLpVideoTestimonial[];
}

export interface ShopifyLpVideoPlayerProps {
  src?: string;
  poster?: StaticImageData;
  title: string;
  labels: ShopifyLpVideoPlayerLabels;
  isActive: boolean;
  onPlay: () => void;
}

export interface ShopifyLpFooterProps {
  wordmark: string;
  marquee: string[];
  eyebrow: string;
  title: string;
  titleAccent: string;
  primary: ShopifyLpLink;
  secondary: ShopifyLpLink;
  links: ShopifyLpLink[];
  copyright: string;
  locations: string;
  disclaimer: string;
  backToTop: string;
}
