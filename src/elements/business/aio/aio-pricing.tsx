"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { useIsMobile } from "@/components/hooks/use-mobile";
import AioSectionHead from "@/elements/business/aio/aio-section-head";

import { AioPricingProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

/** A dollar amount that counts to its new value when billing changes. */
function AnimatedPrice({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 120, damping: 22 });
  const text = useTransform(spring, (v) => `$${Math.round(v)}`);

  useEffect(() => {
    if (reduced) spring.jump(value);
    else spring.set(value);
  }, [value, reduced, spring]);

  return <motion.span className="tabular-nums">{text}</motion.span>;
}

/** Our brand colours, read from the page's CSS variables so they stay in step with the theme. */
const CONFETTI_VARS = ["--aio-accent", "--aio-success", "--aio-ink", "--aio-warn"];

/** Confetti that pops up from the switch and drifts down, as in the reference design. */
function fireConfetti(origin: HTMLElement) {
  const rect = origin.getBoundingClientRect();
  const styles = getComputedStyle(origin);
  const colors = CONFETTI_VARS.map((v) => styles.getPropertyValue(v).trim()).filter(Boolean);

  confetti({
    particleCount: 50,
    spread: 60,
    origin: {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    },
    colors,
    ticks: 200,
    gravity: 1.2,
    decay: 0.94,
    startVelocity: 30,
    shapes: ["circle"],
    disableForReducedMotion: true,
  });
}

export default function AioPricing({
  eyebrow,
  title,
  description,
  plans,
  note,
  popularLabel,
  perMonth,
  billing,
  audit,
}: AioPricingProps) {
  const [annual, setAnnual] = useState(false);
  const switchRef = useRef<HTMLButtonElement>(null);
  const isMobile = useIsMobile();

  const handleToggle = (checked: boolean) => {
    setAnnual(checked);
    if (checked && switchRef.current) fireConfetti(switchRef.current);
  };

  return (
    <section id="pricing" className="border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <AioSectionHead eyebrow={eyebrow} title={title} description={description} align="center" />

        {/* billing switch */}
        <div className="mt-10 flex items-center justify-center gap-3 text-sm">
          <span className={cn("animation-standard", annual ? "text-aio-muted" : "text-aio-ink")}>{billing.monthly}</span>
          <Switch
            ref={switchRef}
            checked={annual}
            onCheckedChange={handleToggle}
            aria-label={`${billing.annual} billing`}
            className="data-[state=checked]:bg-aio-accent data-[state=unchecked]:bg-white/15 focus-visible:ring-aio-accent focus-visible:ring-offset-aio-bg"
          />
          <span className={cn("animation-standard", annual ? "text-aio-ink" : "text-aio-muted")}>{billing.annual}</span>
        </div>

        {/* cards: the popular plan rises, the side plans tilt in towards it on desktop */}
        <div className="mx-auto mt-14 grid max-w-md grid-cols-1 gap-4 [perspective:1600px] lg:max-w-none lg:grid-cols-3">
          {plans.map((plan, i) => {
            const side = i === 0 || i === plans.length - 1;
            return (
              <motion.div
                key={plan.name}
                initial={{ y: 50, opacity: 0 }}
                whileInView={
                  isMobile
                    ? { y: 0, opacity: 1 }
                    : {
                        y: plan.popular ? -20 : 0,
                        opacity: 1,
                        x: i === 0 ? 30 : side ? -30 : 0,
                        scale: side ? 0.94 : 1,
                        rotateY: i === 0 ? 10 : side ? -10 : 0,
                      }
                }
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.6, type: "spring", stiffness: 100, damping: 30, delay: 0.2, opacity: { duration: 0.5 } }}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 text-center",
                  plan.popular
                    ? "z-10 border-2 border-aio-accent bg-[linear-gradient(180deg,rgba(61,139,255,0.12),transparent_55%)] bg-aio-panel shadow-[0_0_80px_-24px_rgba(61,139,255,0.6)]"
                    : "z-0 border-aio-line bg-aio-panel lg:mt-5",
                  i === 0 && "origin-right",
                  i === plans.length - 1 && "origin-left",
                )}
              >
                {plan.popular && (
                  <span className="absolute right-0 top-0 flex items-center gap-1 rounded-bl-xl rounded-tr-xl bg-aio-accent px-2.5 py-1 text-[12px] font-semibold text-white">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {popularLabel}
                  </span>
                )}

                <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-aio-text">{plan.name}</p>

                <div className="mt-6 flex items-baseline justify-center gap-x-2">
                  <span className="text-5xl font-medium tracking-tight text-aio-ink">
                    {plan.monthly !== undefined ? <AnimatedPrice value={annual ? plan.yearly ?? plan.monthly : plan.monthly} /> : plan.priceLabel}
                  </span>
                  {plan.monthly !== undefined && <span className="text-sm text-aio-muted">{perMonth}</span>}
                </div>
                <p className="mt-1 text-xs text-aio-muted">
                  {plan.monthly === undefined ? billing.quote : annual ? billing.billedAnnually : billing.billedMonthly}
                </p>

                <ul className="mt-7 flex flex-col gap-2.5 text-left text-sm text-aio-text">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", plan.popular ? "text-aio-accent" : "text-aio-success")} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <hr className="mb-5 border-aio-line" />
                  <a
                    href={plan.href}
                    className={cn(
                      "block w-full rounded-md px-4 py-3 text-sm font-medium animation-standard",
                      plan.popular
                        ? "bg-white text-aio-bg hover:bg-white/85"
                        : "border border-aio-line-strong text-aio-ink hover:border-white/30 hover:bg-white/[0.06]",
                    )}
                  >
                    {plan.cta}
                  </a>
                  <p className="mt-5 text-xs leading-5 text-aio-muted">{plan.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-12 text-center text-sm text-aio-text">
          {audit.text}{" "}
          <a href={audit.href} className="inline-flex items-center gap-1 font-medium text-aio-ink underline-offset-4 hover:underline">
            {audit.linkLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </p>
        <p className="mt-3 text-center text-[13px] text-aio-muted">{note}</p>
      </div>
    </section>
  );
}
