"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUp, Phone } from "lucide-react";
import Marquee from "react-fast-marquee";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { nonRefundablePolicy } from "@/content/legal/non-refundable-policy";
import { ShopifyLpFooterProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

import LogoBlack from "../../../../public/favicon/logo-black.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * Light version of the AIO footer. Curtain reveal (tablet and up): the footer
 * is fixed behind the page and shows through a clipped box as the page scrolls
 * away. On phones it is a normal block, so the long disclaimer always fits. A giant
 * outlined wordmark rises in, the services run in a marquee, and the main
 * call to action sits in the middle. The Shopify disclaimer and the
 * Non-Refundable Policy stay in the bottom bar.
 */

const PILL =
  "rounded-full border border-shop-line bg-white text-shop-text shadow-sm transition-colors duration-300 hover:border-shop-accent hover:text-shop-accent";

export default function ShopifyLpFooter({
  wordmark,
  marquee,
  eyebrow,
  title,
  titleAccent,
  primary,
  secondary,
  links,
  copyright,
  locations,
  disclaimer,
  backToTop,
}: ShopifyLpFooterProps) {
  const wrapper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".shop-footer-wordmark",
        { yPercent: 25, scale: 0.85, opacity: 0 },
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: { trigger: wrapper.current, start: "top 80%", end: "bottom bottom", scrub: 1 },
        },
      );
      gsap.fromTo(
        ".shop-footer-rise",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: wrapper.current, start: "top 45%", end: "bottom bottom", scrub: 1 },
        },
      );
    },
    { scope: wrapper },
  );

  return (
    <div ref={wrapper} className="shop-lp relative w-full md:h-svh md:min-h-[720px] md:[clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]">
      <footer className="relative flex w-full flex-col justify-between overflow-hidden bg-shop-paper text-shop-ink md:fixed md:bottom-0 md:left-0 md:h-svh md:min-h-[720px]">
        {/* Faint grid, faded at the top and bottom. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[size:60px_60px] [background-image:linear-gradient(to_right,var(--shop-hairline)_1px,transparent_1px),linear-gradient(to_bottom,var(--shop-hairline)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
        />

        {/* Giant outlined wordmark. */}
        <div
          aria-hidden
          className="shop-footer-wordmark pointer-events-none absolute -bottom-[4vh] left-1/2 -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-shop-line to-transparent to-60% bg-clip-text font-heading text-[19vw] leading-[0.75] tracking-tight text-transparent [-webkit-text-stroke:1px_var(--shop-line)]"
        >
          {wordmark}
        </div>

        {/* Services marquee. */}
        <div className="relative z-10 mt-16 border-y border-shop-hairline bg-white py-4 md:mt-20">
          <Marquee speed={35} autoFill>
            {marquee.map((item) => (
              <span
                key={item}
                className="flex items-center gap-10 px-5 text-xs font-medium uppercase tracking-[0.3em] text-shop-muted"
              >
                {item}
                <span className="text-shop-accent">✦</span>
              </span>
            ))}
          </Marquee>
        </div>

        {/* Centre: call to action. */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-16 text-center md:py-0">
          <p className="shop-footer-rise inline-flex rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-shop-text ring-1 ring-shop-line-soft">
            {eyebrow}
          </p>
          <h2 className="shop-footer-rise mb-10 mt-6 text-[48px] leading-[1] tracking-[-0.05em] md:text-[80px] lg:text-[104px]">
            <span className="font-semibold">{title}</span>{" "}
            <span className="font-light italic text-shop-accent">{titleAccent}</span>
          </h2>
          <div className="shop-footer-rise flex w-full flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-4">
              <MagneticButton
                href={primary.href}
                className="gap-2 rounded-full bg-shop-ink px-8 py-4 text-sm font-semibold text-white hover:bg-shop-accent md:text-base"
              >
                {primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </MagneticButton>
              <MagneticButton
                href={secondary.href}
                className={cn(PILL, "gap-2 px-8 py-4 text-sm font-semibold text-shop-ink md:text-base")}
              >
                <Phone className="h-4 w-4" aria-hidden />
                {secondary.label}
              </MagneticButton>
            </div>
            <nav aria-label="Legal" className="flex flex-wrap justify-center gap-3">
              {links.map((link) => (
                <Link key={link.label} href={link.href} className={cn(PILL, "px-5 py-2.5 text-xs md:text-sm")}>
                  {link.label}
                </Link>
              ))}
              <Dialog>
                <DialogTrigger asChild>
                  <button type="button" className={cn(PILL, "px-5 py-2.5 text-xs md:text-sm")}>
                    {nonRefundablePolicy.trigger}
                  </button>
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] max-w-[320px] overflow-y-auto rounded-lg sm:max-w-[425px] md:max-w-2xl lg:max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>{nonRefundablePolicy.title}</DialogTitle>
                    <DialogDescription className="font-medium text-paragraph">
                      {nonRefundablePolicy.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="whitespace-pre-line p-4 text-sm text-paragraph">{nonRefundablePolicy.body}</div>
                </DialogContent>
              </Dialog>
            </nav>
          </div>
        </div>

        {/* Bottom bar. Extra space on phones for the sticky call bar. */}
        <div className="relative z-20 flex w-full flex-col gap-4 px-6 pb-24 md:px-12 md:pb-8">
          <p className="mx-auto max-w-4xl text-center text-[11px] leading-relaxed text-shop-muted">{disclaimer}</p>
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="order-2 flex items-center gap-3 text-xs text-shop-muted md:order-1">
              <Image src={LogoBlack} alt="Zevitech" className="h-5 w-auto" />
              <span>
                © {new Date().getFullYear()} {copyright}
              </span>
            </div>
            <span
              className={cn(
                PILL,
                "order-1 cursor-default px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] hover:border-shop-line hover:text-shop-text md:order-2",
              )}
            >
              {locations}
            </span>
            <MagneticButton
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              ariaLabel={backToTop}
              className={cn(PILL, "group order-3 hidden h-12 w-12 md:inline-flex")}
            >
              <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" aria-hidden />
            </MagneticButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
