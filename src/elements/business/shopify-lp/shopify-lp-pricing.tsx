"use client";

import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  ShieldCheck,
} from "lucide-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { useShopifyLpPackage } from "@/elements/business/shopify-lp/shopify-lp-package-context";
import {
  ShopifyLpPlanValue,
  ShopifyLpPricingProps,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Three plan cards (the featured one darker and raised), a reassurance line,
 * a custom-quote card, and a "Compare all features" table that opens below.
 * On phones the table shows one plan at a time, picked with a switch.
 */

function PlanValue({
  value,
  included,
  notIncluded,
}: {
  value: ShopifyLpPlanValue;
  included: string;
  notIncluded: string;
}) {
  if (typeof value === "string")
    return <span className="font-semibold text-shop-ink">{value}</span>;
  return value ? (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-shop-tint text-shop-accent">
      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      <span className="sr-only">{included}</span>
    </span>
  ) : (
    <span className="inline-flex h-6 w-6 items-center justify-center text-shop-line">
      <Minus className="h-4 w-4" aria-hidden />
      <span className="sr-only">{notIncluded}</span>
    </span>
  );
}

export default function ShopifyLpPricing({
  eyebrow,
  title,
  titleAccent,
  description,
  featuredBadge,
  choosePrefix,
  plans,
  reassurance,
  compareOpenLabel,
  compareCloseLabel,
  compareFeatureLabel,
  included,
  notIncluded,
  comparison,
  custom,
  faqPrompt,
  faqLink,
}: ShopifyLpPricingProps) {
  const { choosePackage } = useShopifyLpPackage();
  const [compareOpen, setCompareOpen] = useState(false);
  const [mobilePlan, setMobilePlan] = useState(
    plans.find((plan) => plan.featured)?.id ?? plans[0]?.id,
  );

  return (
    <section className="bg-shop-tint text-shop-ink">
      <div className="layout-standard py-20 md:py-28">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          layout="center"
        />

        <div className="mt-12 grid items-center gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "group flex flex-col gap-4 rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1 lg:p-8",
                plan.featured
                  ? "border-shop-navy bg-shop-navy text-white shadow-2xl md:py-10 lg:py-12"
                  : "border-shop-tint-line bg-white hover:shadow-lg",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[19px] font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full bg-shop-accent px-3 py-1 text-xs font-semibold text-white">
                    {featuredBadge}
                  </span>
                )}
              </div>
              <p className="font-heading text-[48px] font-bold leading-none tracking-[-0.03em]">
                {plan.price}
              </p>
              <p
                className={cn(
                  "text-[15px]",
                  plan.featured ? "text-shop-navy-text" : "text-shop-text",
                )}
              >
                {plan.description}
              </p>
              <ul
                className={cn(
                  "flex flex-1 flex-col gap-2.5 border-t pt-5 text-[15px]",
                  plan.featured
                    ? "border-shop-navy-line text-shop-navy-text"
                    : "border-shop-hairline text-shop-text",
                )}
              >
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check
                      className={cn(
                        "mt-1 h-4 w-4 shrink-0",
                        plan.featured
                          ? "text-shop-navy-accent"
                          : "text-shop-accent",
                      )}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#quote"
                onClick={() => choosePackage(`${plan.name} (${plan.price})`)}
                className={cn(
                  "mt-2 flex min-h-[52px] items-center justify-center gap-2 rounded-full font-semibold animation-standard",
                  plan.featured
                    ? "bg-shop-accent text-white hover:bg-shop-accent-hover"
                    : "bg-shop-ink text-white hover:bg-shop-accent",
                )}
              >
                {choosePrefix} {plan.name}
                <ArrowRight
                  className="h-4 w-4 animation-standard group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </div>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-shop-text">
          {reassurance.map((point) => (
            <li key={point} className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-shop-accent" aria-hidden />
              {point}
            </li>
          ))}
        </ul>

        {/* Comparison table */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={compareOpen}
            aria-controls="shop-plan-compare"
            onClick={() => setCompareOpen((open) => !open)}
            className="flex items-center gap-2 rounded-full border border-shop-tint-line bg-white px-6 py-3 text-sm font-semibold animation-standard hover:border-shop-accent hover:text-shop-accent"
          >
            {compareOpen ? compareCloseLabel : compareOpenLabel}
            <ChevronDown
              className={cn(
                "h-4 w-4 animation-standard",
                compareOpen && "rotate-180",
              )}
              aria-hidden
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {compareOpen && (
            <motion.div
              id="shop-plan-compare"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-[28px] border border-shop-tint-line bg-white p-4 md:p-8">
                {/* Phones: pick one plan to compare against the feature list. */}
                <div
                  role="radiogroup"
                  aria-label={compareOpenLabel}
                  className="mb-4 flex rounded-full bg-shop-soft p-1 md:hidden"
                >
                  {plans.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      role="radio"
                      aria-checked={mobilePlan === plan.id}
                      onClick={() => setMobilePlan(plan.id)}
                      className={cn(
                        "flex-1 rounded-full px-2 py-2 text-xs font-semibold animation-standard",
                        mobilePlan === plan.id
                          ? "bg-white text-shop-ink shadow-sm"
                          : "text-shop-muted",
                      )}
                    >
                      {plan.name}
                    </button>
                  ))}
                </div>

                <table className="w-full border-collapse text-left text-sm md:text-[15px]">
                  <thead>
                    <tr className="border-b border-shop-hairline">
                      <th
                        scope="col"
                        className="py-4 pr-4 font-semibold text-shop-muted"
                      >
                        {compareFeatureLabel}
                      </th>
                      {plans.map((plan) => (
                        <th
                          key={plan.id}
                          scope="col"
                          className={cn(
                            "w-[34%] px-2 py-4 text-center md:w-[18%]",
                            mobilePlan !== plan.id && "hidden md:table-cell",
                          )}
                        >
                          <span className="block font-semibold text-shop-ink">
                            {plan.name}
                          </span>
                          <span className="block font-heading text-lg font-bold text-shop-accent">
                            {plan.price}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {comparison.map((group) => (
                    <tbody key={group.title}>
                      <tr>
                        <th
                          scope="colgroup"
                          colSpan={plans.length + 1}
                          className="pb-2 pt-7 text-xs font-semibold uppercase tracking-[0.08em] text-shop-accent"
                        >
                          {group.title}
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr
                          key={row.name}
                          className="border-b border-shop-hairline last:border-b-0 hover:bg-shop-paper"
                        >
                          <th
                            scope="row"
                            className="py-3 pr-4 font-normal text-shop-text"
                          >
                            {row.name}
                          </th>
                          {plans.map((plan) => (
                            <td
                              key={plan.id}
                              className={cn(
                                "px-2 py-3 text-center",
                                plan.featured && "md:bg-shop-tint",
                                mobilePlan !== plan.id &&
                                  "hidden md:table-cell",
                              )}
                            >
                              <PlanValue
                                value={row.values[plan.id] ?? false}
                                included={included}
                                notIncluded={notIncluded}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom quote */}
        <div className="mt-10 flex flex-col gap-6 rounded-[28px] border border-shop-tint-line bg-white p-7 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-[620px]">
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">
              {custom.title}
            </h3>
            <p className="mt-1.5 text-shop-text">{custom.description}</p>
          </div>
          <a
            href="#quote"
            onClick={() => choosePackage(custom.packageName)}
            className="group flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full border border-shop-ink px-7 font-semibold animation-standard hover:bg-shop-ink hover:text-white"
          >
            {custom.cta}
            <ArrowRight
              className="h-4 w-4 animation-standard group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </div>

        <p className="mt-6 text-center text-sm text-shop-muted">
          {faqPrompt}{" "}
          <a
            href="#faq"
            className="font-semibold text-shop-accent underline-offset-2 hover:underline"
          >
            {faqLink}
          </a>
        </p>
      </div>
    </section>
  );
}
