"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Check, CircleAlert } from "lucide-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { ShopifyLpProblemsProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Before / after cards. A switch flips all three cards between the problem and
 * our fix. In the problem state the photo is muted and grey; in the fix state
 * it comes back to full colour. The first time
 * the section is in view it flips to the fix once by itself, unless the
 * visitor has already used the switch.
 */

type Mode = "problem" | "fix";

const AUTO_FLIP_MS = 2600;

export default function ShopifyLpProblems({
  eyebrow,
  title,
  titleAccent,
  description,
  problemLabel,
  fixLabel,
  items,
}: ShopifyLpProblemsProps) {
  const [mode, setMode] = useState<Mode>("problem");
  const touched = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = window.setTimeout(() => {
      if (!touched.current) setMode("fix");
    }, AUTO_FLIP_MS);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion]);

  const choose = (next: Mode) => {
    touched.current = true;
    setMode(next);
  };

  const options: { value: Mode; label: string }[] = [
    { value: "problem", label: problemLabel },
    { value: "fix", label: fixLabel },
  ];

  return (
    <section ref={sectionRef} className="bg-white text-shop-ink">
      <div className="layout-standard py-20 md:py-28">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          layout="stack"
          aside={
            <div
              role="radiogroup"
              aria-label={title}
              className="flex w-fit shrink-0 rounded-full bg-shop-soft p-1"
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={mode === option.value}
                  onClick={() => choose(option.value)}
                  className={cn(
                    "relative rounded-full px-5 py-2.5 text-sm font-semibold animation-standard",
                    mode === option.value
                      ? "text-white"
                      : "text-shop-muted hover:text-shop-ink",
                  )}
                >
                  {mode === option.value && (
                    <motion.span
                      layoutId="shop-problems-switch"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className={cn(
                        "absolute inset-0 rounded-full",
                        option.value === "fix"
                          ? "bg-shop-accent"
                          : "bg-shop-ink",
                      )}
                    />
                  )}
                  <span className="relative">{option.label}</span>
                </button>
              ))}
            </div>
          }
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const fixed = mode === "fix";
            return (
              <li
                key={item.visual}
                className={cn(
                  "flex flex-col gap-3 rounded-[28px] border p-3 animation-standard",
                  fixed
                    ? "border-shop-tint-line bg-shop-tint"
                    : "border-shop-hairline bg-shop-paper",
                )}
              >
                <div className="relative h-[220px] overflow-hidden rounded-[20px] bg-shop-soft">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className={cn(
                      "object-cover transition-all duration-700 ease-out",
                      fixed
                        ? "scale-105 grayscale-0"
                        : "scale-100 opacity-80 grayscale",
                    )}
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={mode}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, delay: index * 0.06 }}
                      className={cn(
                        "absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md",
                        fixed
                          ? "bg-shop-accent text-white"
                          : "bg-white text-shop-ink",
                      )}
                    >
                      {fixed ? (
                        <Check
                          className="h-3.5 w-3.5"
                          strokeWidth={3}
                          aria-hidden
                        />
                      ) : (
                        <CircleAlert
                          className="h-3.5 w-3.5 text-shop-muted"
                          aria-hidden
                        />
                      )}
                      {fixed ? item.fixTag : item.problemTag}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="flex flex-1 flex-col rounded-[20px] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-shop-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold animation-standard",
                        fixed
                          ? "bg-shop-accent-soft text-shop-accent"
                          : "bg-shop-soft text-shop-muted",
                      )}
                    >
                      {fixed ? fixLabel : problemLabel}
                    </span>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={mode}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="mt-4 font-heading text-xl font-bold tracking-[-0.01em]">
                        {fixed ? item.fixTitle : item.title}
                      </h3>
                      <p className="mt-2 text-[15px] text-shop-text">
                        {fixed ? item.fixDescription : item.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
