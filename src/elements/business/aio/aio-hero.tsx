"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import AioWorkDemo from "@/elements/business/aio/aio-work-demo";
import AioEngineLogo from "@/elements/business/aio/aio-engine-logo";
import { AioHeroProps } from "@/interfaces/aio-interfaces";

const ENGINE_INTERVAL_MS = 2400;

export default function AioHero({
  badgeTag,
  badge,
  titleLead,
  engines,
  description,
  primaryCta,
  secondaryCta,
  note,
  demo,
}: AioHeroProps) {
  const [engineIdx, setEngineIdx] = useState(0);
  const engine = engines[engineIdx];

  useEffect(() => {
    const id = setInterval(() => setEngineIdx((i) => (i + 1) % engines.length), ENGINE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [engines.length]);

  return (
    <section className="relative isolate overflow-hidden pt-28 md:pt-36">
      <div className="layout-standard flex max-w-[1240px] flex-col items-center text-center">
        <motion.a
          href="#how-it-works"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-aio-line-strong bg-white/[0.03] py-1 pl-1 pr-3 text-[13px] text-aio-text animation-standard hover:border-white/30 hover:text-aio-ink"
        >
          <span className="rounded-full bg-aio-warn px-2 py-0.5 text-[11px] font-semibold uppercase text-white">{badgeTag}</span>
          {badge}
          <ArrowRight className="h-3.5 w-3.5" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-aio-ink sm:text-5xl md:text-[64px]"
        >
          {titleLead}
          <span className="sr-only"> {engines.map((e) => e.name).join(", ")}</span>
          {/* every logo sits in the same grid cell, so old and new cross-fade with no blank frame */}
          <span aria-hidden="true" className="mt-1 flex h-[1.2em] items-center justify-center">
            <span className="inline-grid overflow-hidden py-[0.08em] text-[0.72em] sm:text-[1em]">
              <AnimatePresence initial={false}>
                <motion.span
                  key={engine.id}
                  initial={{ opacity: 0, y: "55%", filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: "-55%", filter: "blur(12px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center gap-[0.28em] whitespace-nowrap [grid-area:1/1]"
                >
                  <AioEngineLogo id={engine.id} className="h-[0.82em] w-[0.82em]" />
                  <span>{engine.name}</span>
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-aio-text md:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="#audit"
            className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-aio-bg animation-standard hover:bg-white/90"
          >
            {primaryCta}
            <ArrowRight className="h-4 w-4 animation-standard group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#audit"
            className="rounded-lg border border-aio-line-strong bg-white/[0.03] px-5 py-3 text-sm font-medium text-aio-ink animation-standard hover:bg-white/[0.08]"
          >
            {secondaryCta}
          </Link>
        </motion.div>
      </div>

      <div className="layout-standard relative mt-16 max-w-[1240px] [perspective:1600px] md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 14 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="[transform-origin:50%_0%]"
        >
          <AioWorkDemo engines={engines} content={demo} />
        </motion.div>
        <p className="py-3 text-center text-xs text-aio-muted">{note}</p>
      </div>
    </section>
  );
}
