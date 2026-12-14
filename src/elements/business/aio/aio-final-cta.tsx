"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { AioFinalCtaProps } from "@/interfaces/aio-interfaces";
import { AioAuditFormSchema, AioAuditFormType } from "@/schemas/aio-audit-form-schema";
import { SendAioAuditRequest } from "@/services/aio-lead-service";

export default function AioFinalCta({ eyebrow, title, description, submitLabel, form }: AioFinalCtaProps) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AioAuditFormType>({ resolver: zodResolver(AioAuditFormSchema) });

  const onSubmit = async (data: AioAuditFormType) => {
    const ok = await SendAioAuditRequest(data);
    if (!ok) {
      toast.error(form.error);
      return;
    }
    setSent(true);
    window.gtag_report_conversion?.(undefined, { email: data.email });
  };

  return (
    <section id="audit" className="border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <div className="relative overflow-hidden rounded-3xl border border-aio-line bg-aio-panel px-6 py-16 md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-aio-grid-walk bg-[linear-gradient(var(--aio-line)_1px,transparent_1px),linear-gradient(90deg,var(--aio-line)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-40 left-1/2 h-80 w-[60%] -translate-x-1/2 rounded-full bg-aio-accent/20 blur-[100px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.16em] text-aio-accent">{eyebrow}</p>
            <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-aio-ink md:text-5xl">{title}</h2>
            <p className="mt-5 text-base leading-relaxed text-aio-text md:text-lg">{description}</p>

            {sent ? (
              <p className="mt-10 flex items-center gap-2 rounded-lg border border-aio-success/40 bg-aio-success/10 px-4 py-3 text-sm text-aio-success">
                <Check className="h-4 w-4 shrink-0" /> {form.success}
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10 w-full">
                <div className="flex flex-col gap-2 rounded-xl border border-aio-line-strong bg-aio-bg/80 p-2 backdrop-blur sm:flex-row">
                  <label className="sr-only" htmlFor="aio-website">{form.websiteLabel}</label>
                  <input
                    id="aio-website"
                    placeholder={form.websitePlaceholder}
                    {...register("website")}
                    className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-sm text-aio-ink placeholder:text-aio-muted focus:outline-none"
                  />
                  <label className="sr-only" htmlFor="aio-email">{form.emailLabel}</label>
                  <input
                    id="aio-email"
                    type="email"
                    placeholder={form.emailPlaceholder}
                    {...register("email")}
                    className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-sm text-aio-ink placeholder:text-aio-muted focus:outline-none sm:border-l sm:border-aio-line"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-aio-bg animation-standard hover:bg-white/85 disabled:opacity-60"
                  >
                    {submitLabel}
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
                {(errors.website || errors.email) && (
                  <p role="alert" className="mt-3 text-left text-[13px] text-aio-warn">
                    {errors.website?.message ?? errors.email?.message}
                  </p>
                )}
                <p className="mt-4 text-[13px] text-aio-muted">{form.finePrint}</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
