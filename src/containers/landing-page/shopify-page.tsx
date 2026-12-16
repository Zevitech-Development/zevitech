import ShopifyLpFacts from "@/elements/business/shopify-lp/shopify-lp-facts";
import ShopifyLpFaq from "@/elements/business/shopify-lp/shopify-lp-faq";
import ShopifyLpGuarantees from "@/elements/business/shopify-lp/shopify-lp-guarantees";
import ShopifyLpHeader from "@/elements/business/shopify-lp/shopify-lp-header";
import ShopifyLpHero from "@/elements/business/shopify-lp/shopify-lp-hero";
import ShopifyLpMobileBar from "@/elements/business/shopify-lp/shopify-lp-mobile-bar";
import { ShopifyLpPackageProvider } from "@/elements/business/shopify-lp/shopify-lp-package-context";
import ShopifyLpPortfolio from "@/elements/business/shopify-lp/shopify-lp-portfolio";
import ShopifyLpPricing from "@/elements/business/shopify-lp/shopify-lp-pricing";
import ShopifyLpProblems from "@/elements/business/shopify-lp/shopify-lp-problems";
import ShopifyLpProcess from "@/elements/business/shopify-lp/shopify-lp-process";
import ShopifyLpRibbon from "@/elements/business/shopify-lp/shopify-lp-ribbon";
import ShopifyLpVideoTestimonials from "@/elements/business/shopify-lp/shopify-lp-video-testimonials";
import ShopifyLpReviews from "@/elements/business/shopify-lp/shopify-lp-reviews";
import ShopifyLpServices from "@/elements/business/shopify-lp/shopify-lp-services";
import ShopifyProjectForm from "@/elements/business/shopify-lp/shopify-project-form";

import {
  shopifyLpFactsContent,
  shopifyLpFaqContent,
  shopifyLpFormContent,
  shopifyLpGuaranteesContent,
  shopifyLpHeaderContent,
  shopifyLpHeroContent,
  shopifyLpMobileBarContent,
  shopifyLpPortfolioContent,
  shopifyLpPricingContent,
  shopifyLpProblemsContent,
  shopifyLpProcessContent,
  shopifyLpRibbonContent,
  shopifyLpReviewsContent,
  shopifyLpServicesContent,
  shopifyLpVideoTestimonialsContent,
} from "@/content/landing/shopify-page-content";

export default function ShopifyPage() {
  return (
    <div className="shop-lp scroll-smooth bg-white font-body text-shop-ink antialiased">
      <ShopifyLpPackageProvider>
        <ShopifyLpHeader {...shopifyLpHeaderContent} />
        <main>
          <ShopifyLpHero {...shopifyLpHeroContent} />
          <ShopifyLpRibbon {...shopifyLpRibbonContent} />
          <ShopifyLpFacts {...shopifyLpFactsContent} />
          <ShopifyLpPortfolio {...shopifyLpPortfolioContent} />
          <ShopifyLpProblems {...shopifyLpProblemsContent} />
          <ShopifyLpServices {...shopifyLpServicesContent} />
          <ShopifyLpProcess {...shopifyLpProcessContent} />
          <ShopifyLpPricing {...shopifyLpPricingContent} />
          <ShopifyLpVideoTestimonials {...shopifyLpVideoTestimonialsContent} />
          <ShopifyLpReviews {...shopifyLpReviewsContent} />
          <ShopifyLpGuarantees {...shopifyLpGuaranteesContent} />
          <ShopifyLpFaq {...shopifyLpFaqContent} />
        </main>
        <ShopifyLpMobileBar {...shopifyLpMobileBarContent} />
        <ShopifyProjectForm copy={shopifyLpFormContent} phoneHref={shopifyLpHeaderContent.phone.href} />
      </ShopifyLpPackageProvider>
    </div>
  );
}
