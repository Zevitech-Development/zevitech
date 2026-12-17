import { shopifyLpFooterContent } from "@/content/landing/shopify-page-content";
import ShopifyLpFooter from "@/elements/business/shopify-lp/shopify-lp-footer";

export default function ShopifyLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ShopifyLpFooter {...shopifyLpFooterContent} />
    </>
  );
}
