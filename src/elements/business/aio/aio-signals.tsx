"use client";

import { motion } from "framer-motion";

import AioSectionHead from "@/elements/business/aio/aio-section-head";
import { AioSignalsProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

const BAR_MAX_PX = 170;

export default function AioSignals({ eyebrow, title, description, prompts, platformScores, promptsCard, platformsCard }: AioSignalsProps) {
  const [root, ...children] = prompts;
  const best = Math.max(...platformScores.map((p) => p.value));

  return (
    <section className="border-t border-aio-line bg-aio-panel/40 py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <AioSectionHead eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-12 grid gap-5 xl:grid-cols-2">
          {/* Prompt volumes */}
          <div className="overflow-hidden rounded-2xl border border-aio-line bg-aio-panel">
            {/* Root pill | connector | child pills. The connector spans exactly the children column's height and
                each child sits in an equal row, so every curve starts at the root's edge and ends at its pill. */}
            <div className="flex h-[320px] flex-col justify-center gap-4 p-8 md:flex-row md:items-center md:gap-0">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-aio-line-strong bg-aio-raised px-3 py-2 text-[13px] text-aio-ink md:self-auto"
              >
                {root.query}
                <span className="font-medium">{root.volume}</span>
                <span className="text-aio-success">{root.trend}</span>
              </motion.div>

              <svg
                aria-hidden="true"
                className="hidden h-full w-16 shrink-0 md:block"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
              >
                {children.map((_, i) => {
                  const y = ((i + 0.5) / children.length) * 100;
                  return (
                    <motion.path
                      key={i}
                      d={`M 0 50 C 55 50, 45 ${y}, 100 ${y}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
                    />
                  );
                })}
              </svg>

              <div className="flex min-w-0 flex-col gap-2 md:h-full md:gap-0">
                {children.map((c, i) => (
                  <div key={c.query} className="flex items-center md:flex-1">
                    <motion.div
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
                      className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-aio-line bg-aio-bg px-3 py-1.5 text-[12px] text-aio-text"
                    >
                      {c.query}
                      <span className="text-aio-ink">{c.volume}</span>
                      <span className="text-aio-success">{c.trend}</span>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-aio-line p-8">
              <h3 className="font-medium text-aio-ink">{promptsCard.title}</h3>
              <p className="mt-1 text-sm text-aio-text">{promptsCard.description}</p>
            </div>
          </div>

          {/* Visibility by platform */}
          <div className="overflow-hidden rounded-2xl border border-aio-line bg-aio-panel">
            <div className="flex h-[320px] flex-col p-8">
              <p className="text-[13px] text-aio-text">{platformsCard.label}</p>
              <div className="mt-auto flex items-end gap-2 sm:gap-5">
                {platformScores.map((p, i) => (
                  <div key={p.name} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-[12px] text-aio-text">{p.value}%</span>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: Math.max((p.value / best) * BAR_MAX_PX, 6) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "w-full max-w-[28px] rounded-sm",
                        p.value === best ? "bg-white" : p.value < 5 ? "bg-aio-warn" : "bg-aio-accent",
                      )}
                    />
                    <span className="flex h-7 items-start text-center text-[11px] leading-tight text-aio-muted">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-aio-line p-8">
              <h3 className="font-medium text-aio-ink">{platformsCard.title}</h3>
              <p className="mt-1 text-sm text-aio-text">{platformsCard.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
