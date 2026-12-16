"use client";

import { useReducedMotion } from "framer-motion";
import Marquee from "react-fast-marquee";
import { Sparkle } from "lucide-react";

import { ShopifyLpRibbonProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Two tilted ribbons that cross in an X and scroll in opposite directions:
 * the blue one lists services, the navy one behind it lists niches.
 * Each ribbon is wider than the screen so its tilted ends never show.
 */

interface RibbonRowProps {
  items: string[];
  direction: "left" | "right";
  play: boolean;
  className: string;
  starClassName: string;
}

function RibbonRow({
  items,
  direction,
  play,
  className,
  starClassName,
}: RibbonRowProps) {
  return (
    <div
      className={cn(
        "absolute left-1/2 top-1/2 w-[120%] -translate-x-1/2 py-3 md:py-4",
        className,
      )}
    >
      <Marquee autoFill speed={38} direction={direction} play={play}>
        {items.map((item) => (
          <span key={item} className="flex items-center">
            <span className="whitespace-nowrap text-lg font-semibold uppercase tracking-[-0.01em] md:text-2xl">
              {item}
            </span>
            <Sparkle
              className={cn(
                "mx-5 h-4 w-4 shrink-0 md:mx-7 md:h-5 md:w-5",
                starClassName,
              )}
              aria-hidden="true"
            />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export default function ShopifyLpRibbon({
  label,
  services,
  niches,
}: ShopifyLpRibbonProps) {
  const reduceMotion = useReducedMotion();
  const play = !reduceMotion;

  return (
    <section
      aria-label={label}
      className="relative h-[150px] overflow-hidden bg-shop-paper md:h-[190px]"
    >
      <ul className="sr-only">
        {[...services, ...niches].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div aria-hidden="true">
        <RibbonRow
          items={niches}
          direction="right"
          play={play}
          className="-translate-y-1/2 rotate-[7deg] bg-shop-navy md:rotate-[3deg] text-shop-navy-text"
          starClassName="fill-shop-navy-accent text-shop-navy-accent"
        />
        <RibbonRow
          items={services}
          direction="left"
          play={play}
          className="-translate-y-1/2 -rotate-[7deg] bg-shop-accent md:-rotate-[3deg] text-white shadow-xl"
          starClassName="fill-white text-white"
        />
      </div>
    </section>
  );
}
