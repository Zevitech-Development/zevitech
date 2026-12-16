"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { ShopifyLpHeaderProps } from "@/interfaces/shopify-lp-interfaces";
import { OpenLiveChat } from "@/utils/open-live-chat";

import LogoBlack from "../../../../public/favicon/logo-black.png";

export default function ShopifyLpHeader({
  logoAlt,
  phone,
  chatLabel,
  cta,
}: ShopifyLpHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-shop-line-soft bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="layout-standard flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <Link href="/" className="shrink-0">
          <Image
            src={LogoBlack}
            alt={logoAlt}
            priority
            className="h-7 w-auto md:h-8"
          />
        </Link>
        <div className="flex items-center gap-2 md:gap-5">
          <a
            href={phone.href}
            className="hidden text-[15px] font-medium text-shop-ink animation-standard hover:text-shop-accent md:block"
          >
            {phone.label}
          </a>
          <button
            type="button"
            onClick={OpenLiveChat}
            className="hidden items-center gap-1.5 text-[15px] font-medium text-shop-ink animation-standard hover:text-shop-accent lg:flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> {chatLabel}
          </button>
          <a
            href={cta.href}
            className="rounded-lg bg-shop-accent px-4 py-2.5 text-sm font-semibold text-white animation-standard hover:bg-shop-accent-hover md:text-[15px]"
          >
            {cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
