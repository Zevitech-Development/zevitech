"use client";

import { useRef, useState } from "react";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Check } from "lucide-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { ShopifyLpProcessProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Vertical timeline. A line next to the steps fills with blue as the visitor
 * scrolls, and each step lights up once the line reaches it. The heading
 * stays in place on desktop while the steps scroll past.
 */

export default function ShopifyLpProcess({
  eyebrow,
  title,
  titleAccent,
  description,
  deliverableLabel,
  steps,
}: ShopifyLpProcessProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });
  const [reached, setReached] = useState(reduceMotion ? steps.length : 1);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const last = steps.length - 1;
    setReached(
      Math.max(
        1,
        Math.min(steps.length, Math.floor(progress * last + 0.15) + 1),
      ),
    );
  });

  const activeCount = reduceMotion ? steps.length : reached;

  return (
    <section className="bg-white text-shop-ink">
      <div className="layout-standard grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <ShopifyLpSectionHeading
            eyebrow={eyebrow}
            title={title}
            titleAccent={titleAccent}
            description={description}
            layout="stack"
          />
          <p className="mt-8 hidden font-heading text-[88px] font-bold leading-none tracking-[-0.04em] text-shop-soft lg:block">
            {String(activeCount).padStart(2, "0")}
            <span className="text-shop-line">
              /{String(steps.length).padStart(2, "0")}
            </span>
          </p>
        </div>

        <ol ref={listRef} className="relative flex flex-col gap-6">
          {/* Track and scroll-driven fill, centred on the step dots. */}
          <span
            aria-hidden
            className="absolute bottom-8 left-[19px] top-8 w-0.5 rounded-full bg-shop-soft"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: reduceMotion ? 1 : fill }}
            className="absolute bottom-8 left-[19px] top-8 w-0.5 origin-top rounded-full bg-shop-accent"
          />

          {steps.map((step, index) => {
            const active = index < activeCount;
            return (
              <li key={step.title} className="relative flex gap-5 md:gap-7">
                <span
                  className={cn(
                    "relative z-10 mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-500",
                    active
                      ? "border-shop-accent bg-shop-accent text-white ring-4 ring-shop-tint"
                      : "border-shop-line bg-white text-shop-muted",
                  )}
                >
                  {index + 1}
                </span>

                <div
                  className={cn(
                    "flex-1 rounded-[24px] border p-6 transition-all duration-500 md:p-7",
                    active
                      ? "border-shop-tint-line bg-white shadow-lg"
                      : "border-shop-hairline bg-shop-paper opacity-60",
                  )}
                >
                  <p className="text-[13px] font-semibold text-shop-accent">
                    {step.when}
                  </p>
                  <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-shop-text">
                    {step.description}
                  </p>
                  <p className="mt-5 flex flex-wrap items-center gap-2 border-t border-shop-hairline pt-4 text-sm">
                    <span className="text-shop-muted">{deliverableLabel}</span>
                    <span
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold transition-colors duration-500",
                        active
                          ? "bg-shop-tint text-shop-accent"
                          : "bg-shop-soft text-shop-muted",
                      )}
                    >
                      <Check
                        className="h-3.5 w-3.5"
                        strokeWidth={3}
                        aria-hidden
                      />
                      {step.deliverable}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
