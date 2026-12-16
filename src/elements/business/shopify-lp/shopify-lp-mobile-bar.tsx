import { Phone } from "lucide-react";

import { ShopifyLpMobileBarProps } from "@/interfaces/shopify-lp-interfaces";

/* Leaves room on the right for the site-wide chat bubble. */
export default function ShopifyLpMobileBar({
  call,
  cta,
}: ShopifyLpMobileBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-shop-line bg-white py-2.5 pl-3 pr-[84px] md:hidden">
      <a
        href={call.href}
        className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-shop-line font-semibold text-shop-ink"
      >
        <Phone className="h-4 w-4" aria-hidden="true" /> {call.label}
      </a>
      <a
        href={cta.href}
        className="flex min-h-[48px] flex-[2] items-center justify-center rounded-[10px] bg-shop-accent font-semibold text-white"
      >
        {cta.label}
      </a>
    </div>
  );
}
