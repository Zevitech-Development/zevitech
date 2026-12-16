import {
  ShopifyLpFactsProps,
  ShopifyLpFaqProps,
  ShopifyLpFooterProps,
  ShopifyLpFormCopy,
  ShopifyLpGuaranteesProps,
  ShopifyLpHeaderProps,
  ShopifyLpHeroProps,
  ShopifyLpRibbonProps,
  ShopifyLpVideoTestimonialsProps,
  ShopifyLpMobileBarProps,
  ShopifyLpPortfolioProps,
  ShopifyLpPricingProps,
  ShopifyLpProblemsProps,
  ShopifyLpProcessProps,
  ShopifyLpReviewsProps,
  ShopifyLpServicesProps,
} from "@/interfaces/shopify-lp-interfaces";

import DakinStoreImg from "../../../public/images/shopify-portfolio-img01.png";
import ForeverDemureImg from "../../../public/images/shopify-portfolio-img02.png";
import HeroSubjectImg from "../../../public/images/home-hero-img.png";
import EverythingStoreImg from "../../../public/images/portfolio/EcommerceImg11.png";
import HelixPepImg from "../../../public/images/portfolio/ecommerce-img02.jpg";
import PureLashImg from "../../../public/images/portfolio/ecommerce-img07.jpg";
import OutdoorStoreImg from "../../../public/images/portfolio/ecommerce-img10.png";
import StanleyStoreImg from "../../../public/images/portfolio/ecommerce-img12.png";
import MainlinePepImg from "../../../public/images/portfolio/mainline-pep.jpg";
import MainlinePepFullImg from "../../../public/images/portfolio/mainline-pep-full.jpg";
import MyJoBoutiqueFullImg from "../../../public/images/portfolio/myjo-boutique-full.jpg";
import TestimonialPosterOne from "../../../public/images/testimonials/client-testimonial-1-poster.jpg";
import TestimonialPosterTwo from "../../../public/images/testimonials/client-testimonial-2-poster.jpg";
// Stock photos from Unsplash (free for commercial use, no attribution required).
import ProblemSlowImg from "../../../public/images/shopify-lp/problem-slow-pages.jpg";
import ProblemBrandImg from "../../../public/images/shopify-lp/problem-brand.jpg";
import ProblemCheckoutImg from "../../../public/images/shopify-lp/problem-checkout.jpg";
import ServiceSetupImg from "../../../public/images/shopify-lp/service-setup.jpg";
import ServiceThemeImg from "../../../public/images/shopify-lp/service-theme.jpg";
import ServiceMigrationImg from "../../../public/images/shopify-lp/service-migration.jpg";
import ServiceSpeedImg from "../../../public/images/shopify-lp/service-speed.jpg";
import ServiceAppsImg from "../../../public/images/shopify-lp/service-apps.jpg";
import ReviewClientImg01 from "../../../public/images/reviews/review-client-01.jpg";
import ReviewClientImg02 from "../../../public/images/reviews/review-client-02.jpg";
import ReviewClientImg03 from "../../../public/images/reviews/review-client-03.jpg";
import ReviewClientImg04 from "../../../public/images/reviews/review-client-04.jpg";
import ReviewClientImg05 from "../../../public/images/reviews/review-client-05.jpg";
import ReviewClientImg06 from "../../../public/images/reviews/review-client-06.jpg";
import ReviewClientImg07 from "../../../public/images/reviews/review-client-07.jpg";
import ReviewClientImg08 from "../../../public/images/reviews/review-client-08.jpg";
import ReviewClientImg09 from "../../../public/images/reviews/review-client-09.jpg";
import ReviewClientImg10 from "../../../public/images/reviews/review-client-10.jpg";
import ReviewClientImg11 from "../../../public/images/reviews/review-client-11.jpg";
import ReviewClientImg12 from "../../../public/images/reviews/review-client-12.jpg";
import ReviewClientImg13 from "../../../public/images/reviews/review-client-13.jpg";
import ReviewClientImg14 from "../../../public/images/reviews/review-client-14.jpg";
import ReviewClientImg15 from "../../../public/images/reviews/review-client-15.jpg";
import ReviewClientImg16 from "../../../public/images/reviews/review-client-16.png";

const PHONE = { label: "(302) 217-6872", href: "tel:+13022176872" };
const QUOTE_ANCHOR = "#quote";

export const shopifyLpMeta = {
  title: "Shopify Development Agency | Custom Store Design & Setup | Zevitech",
  description:
    "Shopify development agency for custom store design, store setup and migration to Shopify. Fixed-price quotes, clear packages from $599. Get your store plan in 60 seconds.",
  path: "/landing-pages/shopify-development",
};

export const shopifyLpHeaderContent: ShopifyLpHeaderProps = {
  logoAlt: "Zevitech",
  phone: PHONE,
  chatLabel: "Chat with us",
  cta: { label: "Get my free quote", href: QUOTE_ANCHOR },
};

export const shopifyLpHeroContent: ShopifyLpHeroProps = {
  eyebrow: "Shopify development agency",
  titleLine1: "Shopify stores built",
  titleLine2Lead: "for",
  rotatingWords: ["beauty", "fashion", "wellness", "food", "pet"],
  titleLine2End: "brands.",
  description:
    "Custom Shopify design, setup and migration by an in-house team. Fixed-price plans, with clear packages from $599.",
  primaryCta: "Start Your Project",
  secondaryCta: { label: "Call us", href: PHONE.href },
  formNote: "6 quick questions · about 60 seconds · no obligation",
  orbit: {
    label: "Shopify stores and features built by Zevitech",
    subject: HeroSubjectImg,
    features: [
      {
        label: "Checkout",
        hint: "One-tap payments, any device.",
        icon: "credit-card",
        tone: "green",
      },
      {
        label: "Design",
        hint: "A brand they remember.",
        icon: "palette",
        tone: "violet",
      },
      {
        label: "Speed",
        hint: "Fast on every phone.",
        icon: "gauge",
        tone: "orange",
      },
      {
        label: "Klaviyo",
        hint: "Emails that sell.",
        icon: "mail",
        tone: "blue",
      },
      {
        label: "Reviews",
        hint: "Proof that converts.",
        icon: "star",
        tone: "pink",
      },
      {
        label: "Subscriptions",
        hint: "Repeat orders.",
        icon: "repeat",
        tone: "teal",
      },
    ],
    tiles: [
      { name: "Mainline Pep store", image: MainlinePepImg },
      { name: "Pure Lash Bloom store", image: PureLashImg },
      { name: "Everything streetwear store", image: EverythingStoreImg },
      { name: "HelixPep store", image: HelixPepImg },
      { name: "Forever Demure store", image: ForeverDemureImg },
      { name: "Stanley store", image: StanleyStoreImg },
      { name: "Dakin store", image: DakinStoreImg },
      { name: "JH Corner Outdoors store", image: OutdoorStoreImg },
    ],
    leftNote: {
      title: ["Stores that", "turn visits into sales."],
      text: ["Design, speed and", "checkout, done right."],
    },
    rightNote: {
      title: ["Every niche,", "every device."],
      text: ["Fashion, beauty,", "health and more."],
    },
    noteStores: [
      { name: "Stanley store", image: StanleyStoreImg },
      { name: "Everything store", image: EverythingStoreImg },
      { name: "JH Corner Outdoors store", image: OutdoorStoreImg },
    ],
    badge: "SHOPIFY EXPERTS • FIXED PRICE •",
    cornerLeft: ["Clients in the US,", "UK and Australia."],
    cornerRight: ["Fixed price.", "No surprises."],
  },
};

export const shopifyLpFormContent: ShopifyLpFormCopy = {
  dialogTitle: "Your Shopify project plan",
  dialogDescription:
    "Answer 6 quick questions and get a fixed-price quote and timeline.",
  closeLabel: "Close",
  stepLabel: "Step {current} of {total}",
  doneLabel: "All done",
  percentLabel: "{percent}% complete",
  back: "Back",
  next: "Next",
  skipLabel: "Skip",
  selectedPackage: "Package selected:",
  need: {
    title: "What can we build for you?",
    description: "Pick one. You can change it later.",
    options: [
      {
        value: "new-store",
        label: "A new Shopify store",
        hint: "Launch from scratch",
        icon: "store",
      },
      {
        value: "redesign",
        label: "Redesign my store",
        hint: "New look, better conversion",
        icon: "paintbrush",
      },
      {
        value: "migration",
        label: "Migrate to Shopify",
        hint: "From WooCommerce, Wix, Magento…",
        icon: "arrow-right-left",
      },
      {
        value: "optimization",
        label: "Speed and conversion fixes",
        hint: "Make my current store sell more",
        icon: "gauge",
      },
      {
        value: "custom",
        label: "A custom feature or app",
        hint: "Something specific",
        icon: "puzzle",
      },
    ],
  },
  business: {
    title: "Tell us about your business",
    description: "Helps us show you stores like yours.",
    options: [
      { value: "fashion", label: "Fashion & apparel", icon: "shirt" },
      { value: "beauty", label: "Beauty & skincare", icon: "sparkles" },
      { value: "health", label: "Health & supplements", icon: "heart-pulse" },
      { value: "food", label: "Food & drink", icon: "utensils-crossed" },
      { value: "home", label: "Home & living", icon: "sofa" },
      { value: "electronics", label: "Electronics", icon: "smartphone" },
      { value: "pets", label: "Pets", icon: "paw-print" },
      { value: "other", label: "Something else", icon: "package" },
    ],
    sizeLabel: "How many products?",
    sizeOptions: [
      { value: "1-10", label: "1–10" },
      { value: "11-50", label: "11–50" },
      { value: "51-200", label: "51–200" },
      { value: "200-plus", label: "200+" },
    ],
    urlLabel: "Current store or website",
    urlOptional: "(optional)",
    urlPlaceholder: "yourstore.com",
  },
  features: {
    title: "Which features do you need?",
    description: "Select all that apply, or skip this step.",
    options: [
      { value: "custom-design", label: "Custom design", icon: "palette" },
      { value: "product-upload", label: "Product upload", icon: "upload" },
      {
        value: "payments-shipping",
        label: "Payments & shipping",
        icon: "credit-card",
      },
      { value: "subscriptions", label: "Subscriptions", icon: "repeat" },
      { value: "reviews-upsells", label: "Reviews & upsells", icon: "star" },
      { value: "email", label: "Klaviyo / email", icon: "mail" },
      { value: "seo", label: "SEO setup", icon: "search" },
      { value: "multi-currency", label: "Multi-currency", icon: "globe" },
      { value: "wholesale", label: "Wholesale / B2B", icon: "boxes" },
    ],
  },
  budget: {
    title: "What's your budget?",
    description: "So we recommend the right package, not the biggest one.",
    options: [
      { value: "under-600", label: "Under $600", hint: "Starter setup" },
      { value: "600-1000", label: "$600 – $1,000", hint: "Most popular" },
      {
        value: "1000-3000",
        label: "$1,000 – $3,000",
        hint: "Custom brand store",
      },
      {
        value: "3000-10000",
        label: "$3,000 – $10,000",
        hint: "Advanced build",
      },
      {
        value: "10000-plus",
        label: "$10,000+",
        hint: "Large or custom project",
      },
    ],
  },
  timeline: {
    title: "When do you want to launch?",
    description: "We'll plan the schedule around it.",
    options: [
      { value: "asap", label: "As soon as possible", icon: "zap" },
      { value: "1-month", label: "Within a month", icon: "calendar-days" },
      { value: "1-3-months", label: "In 1–3 months", icon: "calendar-range" },
      { value: "flexible", label: "I'm flexible", icon: "clock" },
    ],
  },
  contact: {
    title: "Where should we send your plan?",
    description: "We'll reply with a fixed-price quote and timeline.",
    nameLabel: "Your name",
    namePlaceholder: "Jane Smith",
    emailLabel: "Email",
    emailPlaceholder: "jane@yourstore.com",
    phoneLabel: "Phone",
    phoneOptional: "(optional)",
    phonePlaceholder: "+1 555 123 4567",
    whatsappLabel: "It's OK to message me on WhatsApp",
    submitLabel: "Get my store plan",
    submittingLabel: "Sending…",
    finePrint: "No spam. Your details stay with Zevitech.",
    error:
      "Something went wrong sending your details. Please try again or call us.",
  },
  done: {
    title: "Your plan is on its way",
    thanks: "Thanks, {name}.",
    description: "A Shopify specialist is reviewing your answers now.",
    summaryTitle: "What you told us",
    summaryLabels: {
      need: "Project",
      business: "Sells",
      size: "Products",
      features: "Features",
      budget: "Budget",
      timeline: "Launch",
    },
    recommendedLabel: "Recommended for you",
    recommendations: {
      "under-600": "Business Starter ($599)",
      "600-1000": "Pro Seller ($899)",
      "1000-3000": "Brand Empire ($1,399)",
    },
    fallbackRecommendation: "A custom build, quoted on a call",
    nextStepsTitle: "What happens next",
    nextSteps: [
      {
        title: "We review your answers",
        text: "A Shopify specialist looks at your project and your current store.",
      },
      {
        title: "You get a fixed-price quote",
        text: "Price, timeline and what's included, by email.",
      },
      {
        title: "Quick call, then we start",
        text: "We answer your questions and agree the plan before any work begins.",
      },
    ],
    callLabel: "Call us now",
    chatLabel: "Chat with us",
  },
};

export const shopifyLpFactsContent: ShopifyLpFactsProps = {
  facts: [
    "Clients in the US, UK and Australia",
    "Fixed-price Shopify packages",
    "Up to 4 revision rounds",
  ],
};

export const shopifyLpPortfolioContent: ShopifyLpPortfolioProps = {
  eyebrow: "Our work",
  title: "Shopify stores",
  titleAccent: "we've built.",
  description: "Real client stores, designed and built by our in-house team.",
  builtLabel: "What we built",
  ctaLabel: "Start a store like this",
  items: [
    {
      name: "Dakin Store",
      category: "Fashion, gadgets & home",
      description:
        "A one-stop store for fashion, gadgets and home decor, with a bold campaign homepage and collections that are easy to shop.",
      image: DakinStoreImg,
      built: ["Custom homepage", "Collections", "New arrivals", "Email signup"],
    },
    {
      name: "Forever Demure",
      category: "Beauty & cosmetics",
      description:
        "A beauty store for makeup, skincare and men's care, with category-led browsing and a clean, editorial look.",
      image: ForeverDemureImg,
      built: [
        "Store design",
        "Category pages",
        "Best-seller tabs",
        "Mobile layout",
      ],
    },
    {
      name: "Jo Boutique",
      category: "Hair, beauty & wellness",
      description:
        "A glam wig, hair care and wellness store with a bold pink brand, shoppable collections and a comparison section that sells the product.",
      image: MyJoBoutiqueFullImg,
      built: [
        "Brand-led homepage",
        "Product collections",
        "Comparison section",
        "Mobile layout",
      ],
    },
  ],
  moreTitle: "More stores we've launched",
  more: [
    {
      name: "Mainline Research",
      niche: "Research peptides",
      image: MainlinePepFullImg,
      fullPage: true,
    },
    {
      name: "Pure Lash Bloom",
      niche: "Beauty & lash care",
      image: PureLashImg,
    },
    {
      name: "JH Corner Outdoors",
      niche: "Outdoor gear",
      image: OutdoorStoreImg,
    },
    { name: "HelixPep", niche: "Research peptides", image: HelixPepImg },
    { name: "Stanley", niche: "Retail & wholesale", image: StanleyStoreImg },
  ],
};

export const shopifyLpProblemsContent: ShopifyLpProblemsProps = {
  eyebrow: "Why stores don't sell",
  title: "Most stores don't have a traffic problem.",
  titleAccent: "They have a store problem.",
  description:
    "Ads bring visitors. The store decides whether they buy. These are the three things we fix first.",
  problemLabel: "The problem",
  fixLabel: "How we fix it",
  items: [
    {
      visual: "speed",
      image: ProblemSlowImg,
      imageAlt: "Woman waiting for a page to load on her phone",
      problemTag: "Still loading\u2026",
      fixTag: "Loads fast",
      title: "Slow pages",
      description:
        "Heavy themes and too many apps keep shoppers waiting on a phone.",
      fixTitle: "Lean, fast pages",
      fixDescription:
        "We build lean and only add the apps you need, so pages load fast on a phone.",
    },
    {
      visual: "brand",
      image: ProblemBrandImg,
      imageAlt: "Skincare product photographed for a brand",
      problemTag: "Looks generic",
      fixTag: "On brand",
      title: "A store that looks like every other",
      description:
        "Default themes make you look small next to the brands you compete with.",
      fixTitle: "Designed around your brand",
      fixDescription:
        "We design around your products and your brand, so the store feels like yours.",
    },
    {
      visual: "checkout",
      image: ProblemCheckoutImg,
      imageAlt: "Shopper paying on a phone",
      problemTag: "Too many steps",
      fixTag: "Short checkout",
      title: "Checkout friction on mobile",
      description:
        "Most orders come from phones, and every extra step loses buyers.",
      fixTitle: "A short path to payment",
      fixDescription:
        "We test every step from product page to payment on real phones.",
    },
  ],
};

export const shopifyLpServicesContent: ShopifyLpServicesProps = {
  eyebrow: "Services",
  title: "Shopify development",
  titleAccent: "services.",
  description:
    "From a first store to a full rebuild, everything is done in-house.",
  designImage: MyJoBoutiqueFullImg,
  designImageAlt: "Jo Boutique Shopify store designed by Zevitech",
  migrationTarget: "Shopify",
  items: [
    {
      visual: "design",
      icon: "palette",
      title: "Custom Shopify store design",
      description: "A store designed for your brand, not a re-coloured theme.",
    },
    {
      visual: "setup",
      icon: "store",
      title: "Shopify store setup",
      description:
        "Products, payments, shipping, taxes and apps, ready to sell.",
      chips: ["Products", "Payments", "Shipping", "Taxes", "Apps"],
      image: ServiceSetupImg,
      imageAlt: "Small business owner packing an order",
    },
    {
      visual: "theme",
      icon: "paintbrush",
      title: "Theme customization",
      description: "Already on a theme? We rebuild the pages that matter.",
      image: ServiceThemeImg,
      imageAlt: "Store design on a desktop screen",
    },
    {
      visual: "migration",
      icon: "arrow-right-left",
      title: "Migration to Shopify",
      description: "Products, customers and SEO kept.",
      chips: ["WooCommerce", "Wix", "Magento"],
      image: ServiceMigrationImg,
      imageAlt: "Online store open on a laptop",
    },
    {
      visual: "speed",
      icon: "gauge",
      title: "Speed and conversion fixes",
      description: "Faster pages and a cleaner path to checkout.",
      image: ServiceSpeedImg,
      imageAlt: "Shopper browsing a store on a phone",
    },
    {
      visual: "apps",
      icon: "puzzle",
      title: "Apps and integrations",
      description:
        "Subscriptions, email, reviews, upsells and custom features.",
      chips: [
        "Subscriptions",
        "Klaviyo",
        "Reviews",
        "Upsells",
        "Custom features",
      ],
      image: ServiceAppsImg,
      imageAlt: "Phone home screen with apps",
    },
  ],
};

export const shopifyLpProcessContent: ShopifyLpProcessProps = {
  eyebrow: "Process",
  title: "How we build",
  titleAccent: "your store.",
  description:
    "Four clear steps, and you know what you get at the end of each one.",
  deliverableLabel: "You get",
  steps: [
    {
      title: "Discovery call",
      when: "Day 1",
      description: "We review your products, competitors and goals.",
      deliverable: "A fixed quote",
    },
    {
      title: "Design",
      when: "Your review",
      description:
        "Homepage, product and cart designs for you to review and change.",
      deliverable: "Designs to approve",
    },
    {
      title: "Build and test",
      when: "Development",
      description: "Development, product upload and testing on real phones.",
      deliverable: "A store tested on mobile",
    },
    {
      title: "Launch",
      when: "Go live",
      description: "We launch with you and make sure orders come through.",
      deliverable: "A live store taking orders",
    },
  ],
};

export const shopifyLpPricingContent: ShopifyLpPricingProps = {
  eyebrow: "Pricing",
  title: "Clear Shopify",
  titleAccent: "pricing.",
  description: "One-time price. No monthly agency fee.",
  featuredBadge: "Most chosen",
  choosePrefix: "Choose",
  plans: [
    {
      id: "business",
      name: "Business Starter",
      price: "$599",
      description: "For new brands that need a clean store, fast.",
      features: [
        "Premium theme customization",
        "Up to 25 products added",
        "Collections, trust badges and newsletter popup",
        "2 revision rounds",
      ],
      featured: false,
    },
    {
      id: "pro",
      name: "Pro Seller",
      price: "$899",
      description: "For growing brands that need to convert.",
      features: [
        "Branding, homepage copy and product page optimization",
        "Up to 50 products added",
        "Reviews, upsells and abandoned cart recovery",
        "3 revision rounds",
      ],
      featured: true,
    },
    {
      id: "brand",
      name: "Brand Empire",
      price: "$1,399",
      description: "For established brands running ads.",
      features: [
        "Klaviyo or Mailchimp, pixel and analytics setup",
        "Up to 100 products added",
        "Landing page for ads and speed optimization",
        "4 revision rounds and 15 days of support",
      ],
      featured: false,
    },
  ],
  reassurance: [
    "Fixed price",
    "No monthly agency fee",
    "Built on your own Shopify account",
  ],
  compareOpenLabel: "Compare all features",
  compareCloseLabel: "Hide comparison",
  compareFeatureLabel: "Feature",
  included: "Included",
  notIncluded: "Not included",
  // Same package data as the main site's Shopify pricing (services-pricing.ts).
  comparison: [
    {
      title: "Store setup",
      rows: [
        {
          name: "Shopify theme setup",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Mobile responsive design",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Products added",
          values: { business: "Up to 25", pro: "Up to 50", brand: "Up to 100" },
        },
        {
          name: "Navigation and menu setup",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Home, product, about and contact pages",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Collection and category setup",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Policy pages (refund, shipping, privacy)",
          values: { business: true, pro: true, brand: true },
        },
      ],
    },
    {
      title: "Design and content",
      rows: [
        {
          name: "Premium theme customization",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Trust badges and conversion elements",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Branding integration (colours, fonts, logo)",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Homepage copywriting",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Product page optimization",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Blog setup",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Custom banner and graphic design",
          values: { business: false, pro: false, brand: true },
        },
        {
          name: "Copywriting for top 5 products",
          values: { business: false, pro: false, brand: true },
        },
      ],
    },
    {
      title: "Marketing and growth",
      rows: [
        {
          name: "Newsletter popup setup",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Basic on-page SEO",
          values: { business: true, pro: true, brand: true },
        },
        {
          name: "Advanced SEO optimization",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Reviews, upsells and premium apps",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Abandoned cart recovery setup",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Social media integration",
          values: { business: false, pro: true, brand: true },
        },
        {
          name: "Klaviyo or Mailchimp integration",
          values: { business: false, pro: false, brand: true },
        },
        {
          name: "Landing page for ads",
          values: { business: false, pro: false, brand: true },
        },
        {
          name: "Store speed optimization",
          values: { business: false, pro: false, brand: true },
        },
        {
          name: "Funnel and upsell setup",
          values: { business: false, pro: false, brand: true },
        },
        {
          name: "Facebook pixel and Google Analytics setup",
          values: { business: false, pro: false, brand: true },
        },
      ],
    },
    {
      title: "Revisions and support",
      rows: [
        {
          name: "Revision rounds",
          values: { business: "2 rounds", pro: "3 rounds", brand: "4 rounds" },
        },
        {
          name: "Post-launch support",
          values: { business: false, pro: false, brand: "15 days" },
        },
      ],
    },
  ],
  custom: {
    title: "Need something bigger?",
    description:
      "Custom features, large catalogues or a full rebuild. Tell us what you need and we'll quote a fixed price.",
    cta: "Get a custom quote",
    packageName: "Custom build",
  },
  faqPrompt: "Questions about pricing?",
  faqLink: "Read the FAQ",
};

// Real client reviews, carried over from the previous Shopify page.
export const shopifyLpReviewsContent: ShopifyLpReviewsProps = {
  eyebrow: "Reviews",
  title: "What store owners",
  titleAccent: "say.",
  description: "Real words from the people we've built Shopify stores for.",
  clientLabel: "Shopify client",
  items: [
    {
      name: "Corey",
      store: "HelixPep",
      avatar: ReviewClientImg16,
      quote:
        "They jumped in and got a broken down website up and going so I could sell my product, then designed me a new website from the ground up. Website is super nice.",
    },
    {
      name: "Sarah T.",
      avatar: ReviewClientImg01,
      quote:
        "Just wanted to say thanks to the team for getting my Shopify store live on time. I had a deadline in mind, and they totally nailed it. Loved how they handled product pages and custom features.",
    },
    {
      name: "Ahmed K.",
      avatar: ReviewClientImg02,
      quote:
        "This was my first time launching a Shopify store, and they made it so smooth. From design to checkout integration, everything looks and feels premium. Super happy!",
    },
    {
      name: "Lina R.",
      avatar: ReviewClientImg03,
      quote:
        "I had an old Shopify store that wasn\u2019t converting well. These guys revamped the entire layout and now my sales have literally doubled. Worth every penny.",
    },
    {
      name: "Jason M.",
      avatar: ReviewClientImg04,
      quote:
        "Can\u2019t recommend them enough for Shopify development. They took my messy ideas and turned them into a fully functioning, mobile-friendly store. Very responsive throughout the process.",
    },
    {
      name: "Mehak F.",
      avatar: ReviewClientImg05,
      quote:
        "My last developer ghosted me halfway through my Shopify build. Found this agency online and they not only picked up the project but improved everything I had done so far. Legends.",
    },
    {
      name: "Daniel S.",
      avatar: ReviewClientImg06,
      quote:
        "The level of customization they added to my Shopify store is insane. I asked for a very specific layout, and they built it exactly how I envisioned. Excellent work!",
    },
    {
      name: "Hira N.",
      avatar: ReviewClientImg07,
      quote:
        "Absolutely love how my Shopify store turned out! The branding, the speed, the layout \u2014 everything is on point. I\u2019ve already recommended them to 3 other friends.",
    },
    {
      name: "Eric B.",
      avatar: ReviewClientImg08,
      quote:
        "They set up my entire Shopify dropshipping store from scratch, including product sourcing plugins. Saved me so much time and headache.",
    },
    {
      name: "Zainab A.",
      avatar: ReviewClientImg09,
      quote:
        "We run a small clothing brand and wanted something simple but bold. They built a Shopify site that matches our aesthetic perfectly. Super fast loading and easy to manage.",
    },
    {
      name: "Richard C.",
      avatar: ReviewClientImg10,
      quote:
        "Hired them for a Shopify redesign and they delivered beyond expectations. Cleaner UX, better mobile view, and they even gave some marketing tips. Great experience.",
    },
    {
      name: "Tanya D.",
      avatar: ReviewClientImg11,
      quote:
        "Professional, quick, and super helpful. They handled the whole Shopify setup including payment gateways, shipping zones, and email automation. Will be working with them again soon.",
    },
    {
      name: "Usman G.",
      avatar: ReviewClientImg12,
      quote:
        "I had no idea where to start with my Shopify store. These guys walked me through everything and delivered a ready-to-sell site. Honestly felt like a partner, not just a service provider.",
    },
    {
      name: "Emily R.",
      avatar: ReviewClientImg13,
      quote:
        "Was skeptical at first, but the Shopify site they built for me looks better than I imagined. They even helped me write the product descriptions. Total pros.",
    },
    {
      name: "Moiz J.",
      avatar: ReviewClientImg14,
      quote:
        "One of the best experiences I\u2019ve had working with any agency. They made my Shopify pet store go live within 10 days and handled every technical thing with ease.",
    },
    {
      name: "Sofia L.",
      avatar: ReviewClientImg15,
      quote:
        "They didn\u2019t just build a Shopify store \u2014 they built a brand presence. The logo, the layout, the storytelling across the site \u2014 all felt aligned. Super grateful.",
    },
  ],
};

export const shopifyLpGuaranteesContent: ShopifyLpGuaranteesProps = {
  items: [
    {
      title: "Fixed-price quote",
      description: "The price we quote is the price you pay.",
    },
    {
      title: "Up to 4 revision rounds",
      description: "Changes during design, depending on your package.",
    },
    {
      title: "Your own Shopify account",
      description: "The store is built on your account from day one.",
    },
    {
      title: "Launch support",
      description:
        "We stay with you through launch, and 15 days after on Brand Empire.",
    },
  ],
};

export const shopifyLpFaqContent: ShopifyLpFaqProps = {
  eyebrow: "FAQ",
  title: "Questions,",
  titleAccent: "answered.",
  description:
    "The things store owners ask us most before starting a Shopify project.",
  items: [
    {
      id: "cost",
      question: "How much does it cost to build a Shopify store?",
      answer:
        "Our packages start at $599 for a ready-to-sell store. Custom designs and migrations are quoted after a short call, at a fixed price.",
    },
    {
      id: "timeline",
      question: "How long does it take to build a Shopify store?",
      answer:
        "A simple store with a few products can be ready in days. Larger catalogs and custom features take a few weeks; you get the timeline with your quote.",
    },
    {
      id: "migration",
      question: "Can you migrate my store from WooCommerce or Wix?",
      answer:
        "Yes. We move your products, customers and content to Shopify and set up redirects so you keep your search rankings.",
    },
    {
      id: "developer",
      question: "Do I need a Shopify developer, or can I use a theme?",
      answer:
        "A theme gets you online. A developer makes the store faster, on-brand and easier to buy from, which is what turns ad clicks into orders.",
    },
    {
      id: "integrations",
      question: "Can you connect my store to Klaviyo, a CRM or other apps?",
      answer:
        "Yes. We set up email marketing, reviews, upsells, analytics and other apps, and recommend only the ones your store needs.",
    },
  ],
};

export const shopifyLpMobileBarContent: ShopifyLpMobileBarProps = {
  call: { label: "Call", href: PHONE.href },
  cta: { label: "Get free quote", href: QUOTE_ANCHOR },
};

export const shopifyLpFooterDisclaimer =
  'Zevitech is an independent company that provides design and development services for e-commerce solutions. We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with Shopify Inc., or any of its subsidiaries or affiliates. The name "Shopify" as well as related names, marks, emblems, and images are registered trademarks of their respective owners.';

export const shopifyLpFooterContent: ShopifyLpFooterProps = {
  wordmark: "ZEVITECH",
  marquee: [
    "Custom Shopify design",
    "Store setup",
    "Migration to Shopify",
    "Theme customization",
    "Speed optimization",
    "Apps and integrations",
  ],
  eyebrow: "Shopify development agency",
  title: "Ready to build",
  titleAccent: "your store?",
  primary: { label: "Start your project", href: QUOTE_ANCHOR },
  secondary: PHONE,
  links: [
    { label: "Privacy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms-service" },
    { label: "Contact", href: "/contact-us" },
  ],
  copyright: "Zevitech. All rights reserved.",
  locations: "US \u00b7 UK \u00b7 Australia",
  disclaimer: shopifyLpFooterDisclaimer,
  backToTop: "Back to top",
};

export const shopifyLpRibbonContent: ShopifyLpRibbonProps = {
  label: "What we build on Shopify",
  services: [
    "Custom Shopify design",
    "Store setup",
    "Migration to Shopify",
    "Theme customisation",
    "Speed optimisation",
    "Klaviyo email flows",
    "Subscriptions",
    "Checkout upgrades",
  ],
  niches: [
    "Beauty",
    "Fashion",
    "Wellness",
    "Food & drink",
    "Pet",
    "Home & living",
    "Fitness",
    "Jewellery",
  ],
};

// Video testimonials. Quotes are taken from the clients' own words in each video.
// Only items with a videoSrc are shown.
export const shopifyLpVideoTestimonialsContent: ShopifyLpVideoTestimonialsProps =
  {
    eyebrow: "Video reviews",
    title: "Hear from the stores",
    titleAccent: "we build for.",
    description: "Our clients, in their own words.",
    labels: {
      play: "Play video",
      pause: "Pause video",
      mute: "Mute",
      unmute: "Unmute",
      fullscreen: "Full screen",
      seek: "Video progress",
      comingSoon: "Video coming soon",
    },
    items: [
      {
        id: "client-testimonial-1",
        role: "Zevitech client",
        quote:
          "\u201cThey\u2019re so professional\u2026 they\u2019re so great.\u201d",
        videoSrc: "/videos/testimonials/client-testimonial-1.mp4",
        poster: TestimonialPosterOne,
      },
      {
        id: "mainline-research-michael",
        name: "Michael",
        role: "Client",
        company: "Mainline Research",
        quote:
          "\u201cCan\u2019t say anything nicer about the guy. Reach out to Zevitech, he\u2019s the man.\u201d",
        videoSrc: "/videos/testimonials/client-testimonial-2.mp4",
        poster: TestimonialPosterTwo,
      },
    ],
  };
