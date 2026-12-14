import AioHeader from "@/elements/business/aio/aio-header";
import AioHero from "@/elements/business/aio/aio-hero";
import AioLogoWall from "@/elements/business/aio/aio-logo-wall";
import AioNetworkReveal from "@/elements/business/aio/aio-network-reveal";
import AioCapabilities from "@/elements/business/aio/aio-capabilities";
import AioSignals from "@/elements/business/aio/aio-signals";
import AioProcess from "@/elements/business/aio/aio-process";
import AioResults from "@/elements/business/aio/aio-results";
import AioCtaMockup from "@/elements/business/aio/aio-cta-mockup";
import AioPricing from "@/elements/business/aio/aio-pricing";
import AioFaq from "@/elements/business/aio/aio-faq";
import AioFinalCta from "@/elements/business/aio/aio-final-cta";
import AioFooter from "@/elements/business/aio/aio-footer";

import {
  aioCapabilitiesContent,
  aioCtaMockupContent,
  aioFaqContent,
  aioFinalCtaContent,
  aioFooterContent,
  aioHeaderContent,
  aioHeroContent,
  aioLogoWallContent,
  aioNetworkRevealContent,
  aioPricingContent,
  aioProcessContent,
  aioResultsContent,
  aioSignalsContent,
} from "@/content/landing/aio-page-content";

export default function AioPage() {
  return (
    <div className="aio-lp relative min-h-screen bg-aio-bg font-body text-aio-text antialiased">
      {/* vertical frame lines, as on the content grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-40 hidden w-[94%] max-w-[1336px] -translate-x-1/2 border-x border-aio-line xl:block"
      />

      <AioHeader {...aioHeaderContent} />
      <main>
        <AioHero {...aioHeroContent} />
        <AioLogoWall {...aioLogoWallContent} />
        <AioNetworkReveal {...aioNetworkRevealContent} />
        <AioCapabilities {...aioCapabilitiesContent} />
        <AioSignals {...aioSignalsContent} />
        <AioProcess {...aioProcessContent} />
        <AioResults {...aioResultsContent} />
        <AioCtaMockup {...aioCtaMockupContent} />
        <AioPricing {...aioPricingContent} />
        <AioFaq {...aioFaqContent} />
        <AioFinalCta {...aioFinalCtaContent} />
      </main>
      <AioFooter {...aioFooterContent} />
    </div>
  );
}
