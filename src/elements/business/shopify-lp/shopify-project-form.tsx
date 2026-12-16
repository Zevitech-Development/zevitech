"use client";

import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AnimatePresence,
  Variants,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import {
  ShopifyFormChoice,
  ShopifyFormError,
  choiceItemVariants,
} from "@/elements/business/shopify-lp/shopify-form-choice";
import { useShopifyLpPackage } from "@/elements/business/shopify-lp/shopify-lp-package-context";
import {
  ShopifyLpOption,
  ShopifyProjectFormProps,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";
import {
  ShopifyProjectFormSchema,
  ShopifyProjectFormType,
} from "@/schemas/shopify-lead-form-schema";
import { SendShopifyLead } from "@/services/shopify-lead-service";
import { OpenLiveChat } from "@/utils/open-live-chat";

const TOTAL_STEPS = 6;
const DONE_STEP = TOTAL_STEPS + 1;
const AUTO_ADVANCE_MS = 320;
const AUTO_ADVANCE_STEPS = [1, 4, 5];
const STEP_NAMES = [
  "need",
  "business",
  "features",
  "budget",
  "timeline",
  "contact",
  "done",
];
const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
];

type FieldName = keyof ShopifyProjectFormType;
type ChoiceField = "need" | "business" | "size" | "budget" | "timeline";

const STEP_FIELDS: Record<number, FieldName[]> = {
  1: ["need"],
  2: ["business", "size", "website"],
  3: ["features"],
  4: ["budget"],
  5: ["timeline"],
  6: ["name", "email", "phone", "whatsapp"],
};

const DEFAULT_VALUES: ShopifyProjectFormType = {
  need: "",
  business: "",
  size: "",
  website: "",
  features: [],
  budget: "",
  timeline: "",
  name: "",
  email: "",
  phone: "",
  whatsapp: false,
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

const labelOf = (options: ShopifyLpOption[], value: string) =>
  options.find((option) => option.value === value)?.label ?? "";

const fill = (template: string, values: Record<string, string | number>) =>
  Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, String(value)),
    template,
  );

const inputClass =
  "h-12 w-full rounded-xl border border-shop-line bg-shop-soft px-4 text-[15px] text-shop-ink placeholder:text-shop-muted transition-[border-color,background-color,box-shadow] duration-200 focus:border-shop-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-shop-tint aria-[invalid=true]:border-destructive";

const labelClass = "mb-1.5 block text-sm font-semibold text-shop-ink";

export default function ShopifyProjectForm({
  copy,
  phoneHref,
}: ShopifyProjectFormProps) {
  const { selectedPackage, isFormOpen, setFormOpen } = useShopifyLpPackage();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [tracking, setTracking] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef<number>();
  const hasMoved = useRef(false);
  const hidChat = useRef(false);

  const {
    register,
    setValue,
    getValues,
    watch,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ShopifyProjectFormType>({
    resolver: zodResolver(ShopifyProjectFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const values = watch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    TRACKING_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    });
    if (document.referrer) found.referrer = document.referrer.slice(0, 200);
    setTracking(found);
    return () => window.clearTimeout(advanceTimer.current);
  }, []);

  // Keep the chat bubble from covering the popup's buttons.
  useEffect(() => {
    const tawk = window.Tawk_API;
    try {
      if (isFormOpen && typeof tawk?.hideWidget === "function") {
        tawk.hideWidget();
        hidChat.current = true;
      } else if (
        !isFormOpen &&
        hidChat.current &&
        typeof tawk?.showWidget === "function"
      ) {
        tawk.showWidget();
        hidChat.current = false;
      }
    } catch {}
  }, [isFormOpen]);

  useEffect(() => {
    if (!hasMoved.current) return;
    bodyRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
    window.gtag?.("event", "shopify_form_step", {
      step_number: step,
      step_name: STEP_NAMES[step - 1],
    });
  }, [step]);

  const goTo = (next: number) => {
    window.clearTimeout(advanceTimer.current);
    hasMoved.current = true;
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const goNext = async () => {
    const valid = await trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (valid) goTo(step + 1);
  };

  const pick = (field: ChoiceField, value: string) => {
    setValue(field, value, { shouldValidate: true, shouldDirty: true });
    if (AUTO_ADVANCE_STEPS.includes(step)) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = window.setTimeout(
        () => goTo(step + 1),
        AUTO_ADVANCE_MS,
      );
    }
  };

  const toggleFeature = (value: string) => {
    const current = getValues("features");
    setValue(
      "features",
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
      { shouldDirty: true },
    );
  };

  const onSubmit = async (data: ShopifyProjectFormType) => {
    const ok = await SendShopifyLead({
      name: data.name,
      email: data.email,
      phone: data.phone,
      whatsapp: data.whatsapp,
      need: labelOf(copy.need.options, data.need),
      business: labelOf(copy.business.options, data.business),
      website: data.website,
      size: labelOf(copy.business.sizeOptions, data.size),
      features: data.features.map((value) =>
        labelOf(copy.features.options, value),
      ),
      budget: labelOf(copy.budget.options, data.budget),
      timeline: labelOf(copy.timeline.options, data.timeline),
      selectedPackage,
      tracking,
    });
    if (!ok) {
      toast.error(copy.contact.error);
      return;
    }
    window.gtag_report_conversion?.(undefined, {
      email: data.email,
      phone: data.phone || undefined,
    });
    goTo(DONE_STEP);
  };

  const onFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (step === TOTAL_STEPS) {
      void handleSubmit(onSubmit)(event);
      return;
    }
    event.preventDefault();
    void goNext();
  };

  const isDone = step === DONE_STEP;
  const percent = isDone ? 100 : Math.round(((step - 1) / TOTAL_STEPS) * 100);
  const recommendation =
    selectedPackage ||
    copy.done.recommendations[values.budget] ||
    copy.done.fallbackRecommendation;

  const summary = [
    {
      label: copy.done.summaryLabels.need,
      value: labelOf(copy.need.options, values.need),
    },
    {
      label: copy.done.summaryLabels.business,
      value: labelOf(copy.business.options, values.business),
    },
    {
      label: copy.done.summaryLabels.size,
      value: labelOf(copy.business.sizeOptions, values.size),
    },
    {
      label: copy.done.summaryLabels.features,
      value: values.features
        .map((value) => labelOf(copy.features.options, value))
        .join(", "),
    },
    {
      label: copy.done.summaryLabels.budget,
      value: labelOf(copy.budget.options, values.budget),
    },
    {
      label: copy.done.summaryLabels.timeline,
      value: labelOf(copy.timeline.options, values.timeline),
    },
  ];

  const slide: Variants = {
    enter: (dir: number) => ({ opacity: 0, x: reduceMotion ? 0 : dir * 32 }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.32,
        ease: EASE,
        staggerChildren: 0.035,
        delayChildren: 0.06,
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: reduceMotion ? 0 : dir * -32,
      transition: { duration: 0.18 },
    }),
  };

  const heading = (title: string, description: string) => (
    <motion.div variants={choiceItemVariants} className="mb-5">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-[24px] font-bold leading-tight tracking-[-0.015em] text-shop-ink focus:outline-none md:text-[28px]"
      >
        {title}
      </h2>
      <p className="mt-1.5 text-[15px] text-shop-muted">{description}</p>
    </motion.div>
  );

  const choiceGroup = (
    field: ChoiceField,
    options: ShopifyLpOption[],
    label: string,
    gridClass: string,
    compact = false,
  ) => (
    <div
      role="radiogroup"
      aria-label={label}
      aria-describedby={`shop-${field}-error`}
      className={cn("grid gap-2.5", gridClass)}
    >
      {options.map((option) => (
        <ShopifyFormChoice
          key={option.value}
          option={option}
          compact={compact}
          selected={values[field] === option.value}
          onSelect={() => pick(field, option.value)}
        />
      ))}
    </div>
  );

  const nextLabel =
    step === TOTAL_STEPS
      ? isSubmitting
        ? copy.contact.submittingLabel
        : copy.contact.submitLabel
      : step === 3 && values.features.length === 0
        ? copy.skipLabel
        : copy.next;

  return (
    <Dialog.Root open={isFormOpen} onOpenChange={setFormOpen}>
      <AnimatePresence>
        {isFormOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="shop-lp fixed inset-0 z-[100] bg-shop-ink backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>

            <div className="pointer-events-none fixed inset-0 z-[101] flex md:items-center md:justify-center md:p-6">
              <Dialog.Content
                asChild
                forceMount
                onOpenAutoFocus={(event) => {
                  event.preventDefault();
                  headingRef.current?.focus({ preventScroll: true });
                }}
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 48,
                    scale: reduceMotion ? 1 : 0.97,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 32,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{ type: "spring", stiffness: 340, damping: 32 }}
                  className="shop-lp pointer-events-auto flex h-full w-full flex-col overflow-hidden bg-white font-body text-shop-ink antialiased md:h-auto md:max-h-full md:max-w-[660px] md:rounded-[28px] md:shadow-2xl"
                >
                  <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-shop-navy via-shop-navy-card to-shop-accent px-5 pb-5 pt-5 text-white md:px-8 md:pb-6 md:pt-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur sm:flex">
                          <Sparkles className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <Dialog.Title className="font-heading text-lg font-bold leading-tight md:text-xl">
                            {copy.dialogTitle}
                          </Dialog.Title>
                          <Dialog.Description className="mt-1 text-[13px] text-shop-navy-text md:text-sm">
                            {copy.dialogDescription}
                          </Dialog.Description>
                        </div>
                      </div>
                      <Dialog.Close
                        aria-label={copy.closeLabel}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur animation-standard hover:rotate-90 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </Dialog.Close>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-[13px] font-medium">
                      <span>
                        {isDone
                          ? copy.doneLabel
                          : fill(copy.stepLabel, {
                              current: step,
                              total: TOTAL_STEPS,
                            })}
                      </span>
                      <span className="text-shop-navy-text">
                        {fill(copy.percentLabel, { percent })}
                      </span>
                    </div>
                    <div
                      className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"
                      role="progressbar"
                      aria-label={copy.dialogTitle}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percent}
                    >
                      <motion.div
                        className="h-full rounded-full bg-white"
                        initial={false}
                        animate={{ width: `${Math.max(percent, 4)}%` }}
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    </div>
                  </div>

                  <form
                    onSubmit={onFormSubmit}
                    noValidate
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <div
                      ref={bodyRef}
                      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-8 md:py-7"
                    >
                      {selectedPackage && !isDone && (
                        <p className="mb-5 flex items-center gap-2 rounded-xl border border-shop-tint-line bg-shop-accent-soft px-3.5 py-2.5 text-[13px] text-shop-ink">
                          <Check
                            className="h-4 w-4 shrink-0 text-shop-accent"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>
                            {copy.selectedPackage}{" "}
                            <strong>{selectedPackage}</strong>
                          </span>
                        </p>
                      )}

                      <AnimatePresence
                        mode="wait"
                        initial={false}
                        custom={direction}
                      >
                        <motion.div
                          key={step}
                          custom={direction}
                          variants={slide}
                          initial="enter"
                          animate="center"
                          exit="exit"
                        >
                          {step === 1 && (
                            <>
                              {heading(copy.need.title, copy.need.description)}
                              {choiceGroup(
                                "need",
                                copy.need.options,
                                copy.need.title,
                                "md:grid-cols-2",
                              )}
                              <ShopifyFormError
                                id="shop-need-error"
                                message={errors.need?.message}
                              />
                            </>
                          )}

                          {step === 2 && (
                            <>
                              {heading(
                                copy.business.title,
                                copy.business.description,
                              )}
                              {choiceGroup(
                                "business",
                                copy.business.options,
                                copy.business.title,
                                "grid-cols-2 sm:grid-cols-4",
                                true,
                              )}
                              <ShopifyFormError
                                id="shop-business-error"
                                message={errors.business?.message}
                              />

                              <motion.p
                                variants={choiceItemVariants}
                                className={cn(labelClass, "mt-6")}
                              >
                                {copy.business.sizeLabel}
                              </motion.p>
                              <div
                                role="radiogroup"
                                aria-label={copy.business.sizeLabel}
                                aria-describedby="shop-size-error"
                                className="grid grid-cols-4 gap-2"
                              >
                                {copy.business.sizeOptions.map((option) => {
                                  const selected = values.size === option.value;
                                  return (
                                    <motion.button
                                      key={option.value}
                                      type="button"
                                      role="radio"
                                      aria-checked={selected}
                                      variants={choiceItemVariants}
                                      whileTap={{ scale: 0.96 }}
                                      onClick={() => pick("size", option.value)}
                                      className={cn(
                                        "h-12 rounded-xl border text-[15px] font-semibold transition-[border-color,background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-shop-tint-line",
                                        selected
                                          ? "border-shop-accent bg-gradient-to-br from-shop-accent to-shop-accent-hover text-white"
                                          : "border-shop-line bg-white text-shop-ink hover:border-shop-accent",
                                      )}
                                    >
                                      {option.label}
                                    </motion.button>
                                  );
                                })}
                              </div>
                              <ShopifyFormError
                                id="shop-size-error"
                                message={errors.size?.message}
                              />

                              <motion.div
                                variants={choiceItemVariants}
                                className="mt-6"
                              >
                                <label
                                  htmlFor="shop-website"
                                  className={labelClass}
                                >
                                  {copy.business.urlLabel}{" "}
                                  <span className="font-normal text-shop-muted">
                                    {copy.business.urlOptional}
                                  </span>
                                </label>
                                <input
                                  id="shop-website"
                                  type="text"
                                  inputMode="url"
                                  autoComplete="url"
                                  placeholder={copy.business.urlPlaceholder}
                                  aria-invalid={!!errors.website}
                                  aria-describedby="shop-website-error"
                                  {...register("website")}
                                  className={inputClass}
                                />
                                <ShopifyFormError
                                  id="shop-website-error"
                                  message={errors.website?.message}
                                />
                              </motion.div>
                            </>
                          )}

                          {step === 3 && (
                            <>
                              {heading(
                                copy.features.title,
                                copy.features.description,
                              )}
                              <div
                                role="group"
                                aria-label={copy.features.title}
                                className="grid grid-cols-2 gap-2.5 sm:grid-cols-3"
                              >
                                {copy.features.options.map((option) => (
                                  <ShopifyFormChoice
                                    key={option.value}
                                    option={option}
                                    multi
                                    compact
                                    selected={values.features.includes(
                                      option.value,
                                    )}
                                    onSelect={() => toggleFeature(option.value)}
                                  />
                                ))}
                              </div>
                            </>
                          )}

                          {step === 4 && (
                            <>
                              {heading(
                                copy.budget.title,
                                copy.budget.description,
                              )}
                              {choiceGroup(
                                "budget",
                                copy.budget.options,
                                copy.budget.title,
                                "",
                              )}
                              <ShopifyFormError
                                id="shop-budget-error"
                                message={errors.budget?.message}
                              />
                            </>
                          )}

                          {step === 5 && (
                            <>
                              {heading(
                                copy.timeline.title,
                                copy.timeline.description,
                              )}
                              {choiceGroup(
                                "timeline",
                                copy.timeline.options,
                                copy.timeline.title,
                                "md:grid-cols-2",
                              )}
                              <ShopifyFormError
                                id="shop-timeline-error"
                                message={errors.timeline?.message}
                              />
                            </>
                          )}

                          {step === 6 && (
                            <>
                              {heading(
                                copy.contact.title,
                                copy.contact.description,
                              )}
                              <div className="flex flex-col gap-4">
                                <motion.div variants={choiceItemVariants}>
                                  <label
                                    htmlFor="shop-name"
                                    className={labelClass}
                                  >
                                    {copy.contact.nameLabel}
                                  </label>
                                  <input
                                    id="shop-name"
                                    autoComplete="name"
                                    placeholder={copy.contact.namePlaceholder}
                                    aria-invalid={!!errors.name}
                                    aria-describedby="shop-name-error"
                                    {...register("name")}
                                    className={inputClass}
                                  />
                                  <ShopifyFormError
                                    id="shop-name-error"
                                    message={errors.name?.message}
                                  />
                                </motion.div>
                                <motion.div variants={choiceItemVariants}>
                                  <label
                                    htmlFor="shop-email"
                                    className={labelClass}
                                  >
                                    {copy.contact.emailLabel}
                                  </label>
                                  <input
                                    id="shop-email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder={copy.contact.emailPlaceholder}
                                    aria-invalid={!!errors.email}
                                    aria-describedby="shop-email-error"
                                    {...register("email")}
                                    className={inputClass}
                                  />
                                  <ShopifyFormError
                                    id="shop-email-error"
                                    message={errors.email?.message}
                                  />
                                </motion.div>
                                <motion.div variants={choiceItemVariants}>
                                  <label
                                    htmlFor="shop-phone"
                                    className={labelClass}
                                  >
                                    {copy.contact.phoneLabel}{" "}
                                    <span className="font-normal text-shop-muted">
                                      {copy.contact.phoneOptional}
                                    </span>
                                  </label>
                                  <input
                                    id="shop-phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder={copy.contact.phonePlaceholder}
                                    aria-invalid={!!errors.phone}
                                    aria-describedby="shop-phone-error"
                                    {...register("phone")}
                                    className={inputClass}
                                  />
                                  <ShopifyFormError
                                    id="shop-phone-error"
                                    message={errors.phone?.message}
                                  />
                                </motion.div>
                                <motion.label
                                  variants={choiceItemVariants}
                                  className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-shop-text"
                                >
                                  <input
                                    type="checkbox"
                                    {...register("whatsapp")}
                                    className="peer sr-only"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md border-2 border-shop-line bg-white text-transparent transition-colors duration-200 peer-checked:border-shop-accent peer-checked:bg-shop-accent peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-shop-tint-line"
                                  >
                                    <Check
                                      className="h-3 w-3"
                                      strokeWidth={3.5}
                                    />
                                  </span>
                                  {copy.contact.whatsappLabel}
                                </motion.label>
                                <motion.p
                                  variants={choiceItemVariants}
                                  className="text-xs text-shop-muted"
                                >
                                  {copy.contact.finePrint}
                                </motion.p>
                              </div>
                            </>
                          )}

                          {isDone && (
                            <div className="text-center md:text-left">
                              <motion.div
                                initial={{
                                  scale: reduceMotion ? 1 : 0.4,
                                  opacity: 0,
                                }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 260,
                                  damping: 18,
                                }}
                                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-shop-accent to-shop-navy text-white shadow-lg md:mx-0"
                              >
                                <svg
                                  viewBox="0 0 24 24"
                                  className="h-8 w-8"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                >
                                  <motion.path
                                    d="M5 12.5l4.5 4.5L19 7.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    initial={{
                                      pathLength: reduceMotion ? 1 : 0,
                                    }}
                                    animate={{ pathLength: 1 }}
                                    transition={{
                                      duration: 0.5,
                                      delay: 0.25,
                                      ease: EASE,
                                    }}
                                  />
                                </svg>
                              </motion.div>
                              <h2
                                ref={headingRef}
                                tabIndex={-1}
                                className="font-heading text-[26px] font-bold leading-tight tracking-[-0.015em] text-shop-ink focus:outline-none md:text-[30px]"
                              >
                                {copy.done.title}
                              </h2>
                              <p className="mt-1.5 text-[15px] text-shop-muted">
                                {values.name
                                  ? `${fill(copy.done.thanks, { name: values.name.trim().split(" ")[0] })} `
                                  : ""}
                                {copy.done.description}
                              </p>

                              <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  delay: 0.35,
                                  duration: 0.4,
                                  ease: EASE,
                                }}
                                className="mt-6 rounded-2xl bg-gradient-to-br from-shop-navy to-shop-navy-card p-5 text-left text-white"
                              >
                                <p className="text-[13px] font-medium text-shop-navy-label">
                                  {copy.done.recommendedLabel}
                                </p>
                                <p className="mt-1 font-heading text-xl font-bold">
                                  {recommendation}
                                </p>
                              </motion.div>

                              <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  delay: 0.45,
                                  duration: 0.4,
                                  ease: EASE,
                                }}
                                className="mt-6 text-left"
                              >
                                <p className="mb-3 text-sm font-semibold text-shop-ink">
                                  {copy.done.nextStepsTitle}
                                </p>
                                <ol className="flex flex-col gap-3">
                                  {copy.done.nextSteps.map((item, index) => (
                                    <li key={item.title} className="flex gap-3">
                                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-shop-tint text-[13px] font-bold text-shop-accent">
                                        {index + 1}
                                      </span>
                                      <span>
                                        <span className="block text-[15px] font-semibold text-shop-ink">
                                          {item.title}
                                        </span>
                                        <span className="block text-[13px] text-shop-muted">
                                          {item.text}
                                        </span>
                                      </span>
                                    </li>
                                  ))}
                                </ol>
                              </motion.div>

                              <motion.details
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.55 }}
                                className="group mt-6 rounded-2xl border border-shop-line-soft text-left"
                              >
                                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-shop-ink">
                                  {copy.done.summaryTitle}
                                  <ArrowRight
                                    className="h-4 w-4 text-shop-muted transition-transform duration-200 group-open:rotate-90"
                                    aria-hidden="true"
                                  />
                                </summary>
                                <dl className="border-t border-shop-line-soft">
                                  {summary.map((item) => (
                                    <div
                                      key={item.label}
                                      className="flex justify-between gap-3 border-b border-shop-line-soft px-4 py-2.5 text-sm last:border-b-0"
                                    >
                                      <dt className="text-shop-muted">
                                        {item.label}
                                      </dt>
                                      <dd className="text-right font-medium text-shop-ink">
                                        {item.value || "—"}
                                      </dd>
                                    </div>
                                  ))}
                                </dl>
                              </motion.details>

                              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                                <a
                                  href={phoneHref}
                                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-shop-accent to-shop-accent-hover px-5 font-semibold text-white shadow-md animation-standard hover:shadow-lg"
                                >
                                  <Phone
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />{" "}
                                  {copy.done.callLabel}
                                </a>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormOpen(false);
                                    window.setTimeout(OpenLiveChat, 300);
                                  }}
                                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-xl border border-shop-line px-5 font-semibold text-shop-ink animation-standard hover:border-shop-ink"
                                >
                                  <MessageCircle
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />{" "}
                                  {copy.done.chatLabel}
                                </button>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {!isDone && (
                      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-shop-line-soft bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:px-8 md:pb-5">
                        <button
                          type="button"
                          onClick={() => goTo(step - 1)}
                          className={cn(
                            "flex min-h-[48px] items-center gap-1.5 rounded-xl px-3 text-[15px] font-semibold text-shop-muted animation-standard hover:bg-shop-soft hover:text-shop-ink",
                            step === 1 && "invisible",
                          )}
                          aria-hidden={step === 1}
                          tabIndex={step === 1 ? -1 : 0}
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />{" "}
                          {copy.back}
                        </button>
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileTap={{ scale: 0.97 }}
                          className="group flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-shop-accent to-shop-accent-hover px-6 text-[15px] font-semibold text-white shadow-md transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-shop-tint-line disabled:opacity-70 md:px-7"
                        >
                          {nextLabel}
                          {isSubmitting ? (
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 animation-standard group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </motion.button>
                      </div>
                    )}
                  </form>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
