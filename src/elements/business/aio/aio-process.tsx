"use client";

import { motion } from "framer-motion";

import AioSectionHead from "@/elements/business/aio/aio-section-head";
import { AioProcessProps } from "@/interfaces/aio-interfaces";

export default function AioProcess({ eyebrow, title, description, steps }: AioProcessProps) {
  return (
    <section className="border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <AioSectionHead eyebrow={eyebrow} title={title} description={description} />

        <div className="relative mt-14">
          {/* rail with travelling beam */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px overflow-hidden bg-aio-line-strong lg:block">
            <span className="absolute inset-y-0 left-0 w-1/4 animate-aio-beam-x bg-gradient-to-r from-transparent via-aio-accent to-transparent" />
          </div>

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative"
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-aio-line-strong bg-aio-bg font-mono text-[12px] text-aio-ink">
                  {s.step}
                </span>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-aio-accent">{s.timing}</p>
                <h3 className="mt-2 text-lg font-medium text-aio-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-aio-text">{s.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
