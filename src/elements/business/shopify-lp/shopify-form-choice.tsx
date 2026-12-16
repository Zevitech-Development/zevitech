"use client";

import { AnimatePresence, Variants, motion } from "framer-motion";
import { Check } from "lucide-react";

import { SHOPIFY_LP_ICONS } from "@/elements/business/shopify-lp/shopify-lp-icons";
import {
  ShopifyFormChoiceProps,
  ShopifyFormErrorProps,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

export const choiceItemVariants: Variants = {
  enter: { opacity: 0, y: 10 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.2, 0.7, 0.2, 1] },
  },
};

export function ShopifyFormChoice({
  option,
  selected,
  multi = false,
  compact = false,
  onSelect,
}: ShopifyFormChoiceProps) {
  const Icon = option.icon ? SHOPIFY_LP_ICONS[option.icon] : undefined;

  return (
    <motion.button
      type="button"
      variants={choiceItemVariants}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "relative flex w-full rounded-2xl border bg-white text-left transition-[border-color,background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-shop-tint-line",
        compact
          ? "min-h-[92px] flex-col items-center justify-center gap-2 px-2 py-3 text-center"
          : "min-h-[64px] items-center gap-3.5 p-3.5",
        selected
          ? "border-shop-accent bg-shop-accent-soft shadow-md ring-1 ring-shop-accent"
          : "border-shop-line hover:border-shop-accent hover:shadow-sm",
      )}
    >
      {Icon && (
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
            compact ? "h-9 w-9" : "h-11 w-11",
            selected
              ? "bg-gradient-to-br from-shop-accent to-shop-accent-hover text-white"
              : "bg-shop-tint text-shop-accent",
          )}
        >
          <Icon
            className={compact ? "h-[18px] w-[18px]" : "h-5 w-5"}
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
      )}

      <span className={cn("min-w-0", !compact && "flex-1")}>
        <span
          className={cn(
            "block font-semibold text-shop-ink",
            compact ? "text-[13px] leading-tight" : "text-[15px]",
          )}
        >
          {option.label}
        </span>
        {option.hint && !compact && (
          <span className="mt-0.5 block text-[13px] text-shop-muted">
            {option.hint}
          </span>
        )}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center justify-center border-2 transition-colors duration-200",
          multi ? "rounded-md" : "rounded-full",
          compact
            ? "absolute right-2 top-2 h-[18px] w-[18px]"
            : "h-[22px] w-[22px]",
          selected
            ? "border-shop-accent bg-shop-accent"
            : "border-shop-line bg-white",
        )}
      >
        <AnimatePresence initial={false}>
          {selected && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
              className="flex"
            >
              <Check
                className={
                  compact ? "h-2.5 w-2.5 text-white" : "h-3 w-3 text-white"
                }
                strokeWidth={3.5}
              />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}

export function ShopifyFormError({ id, message }: ShopifyFormErrorProps) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto", x: [0, -5, 5, -3, 0] }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden pt-1.5 text-[13px] font-medium text-destructive"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
