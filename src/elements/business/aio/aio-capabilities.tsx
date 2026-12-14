"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, FileText } from "lucide-react";

import AioSectionHead from "@/elements/business/aio/aio-section-head";
import { AioCapabilitiesProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

const TAB_DURATION_S = 7;

export default function AioCapabilities({ eyebrow, title, description, tabs, tabsLabel, assistant }: AioCapabilitiesProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const tab = tabs[active];

  useEffect(() => {
    if (paused || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % tabs.length), TAB_DURATION_S * 1000);
    return () => clearTimeout(id);
  }, [active, paused, inView, tabs.length]);

  return (
    <section id="services" className="relative border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <AioSectionHead eyebrow={eyebrow} title={title} description={description} />

        <div ref={ref} className="mt-12 overflow-hidden rounded-2xl border border-aio-line bg-aio-panel">
          <div role="tablist" aria-label={tabsLabel} className="flex flex-wrap gap-2 border-b border-aio-line p-3">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                className={cn(
                  "relative overflow-hidden rounded-full border px-4 py-2 text-[13px] animation-standard",
                  i === active
                    ? "border-white/25 bg-white/[0.08] text-aio-ink"
                    : "border-aio-line text-aio-text hover:text-aio-ink",
                )}
              >
                {t.label}
                {i === active && !paused && inView && (
                  <span
                    key={`p-${active}`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left animate-aio-progress bg-aio-accent [animation-duration:7s]"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="min-w-0 border-aio-line p-6 md:p-10 lg:border-r">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="text-2xl font-medium tracking-tight text-aio-ink">{tab.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-aio-text">{tab.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative min-w-0 bg-[linear-gradient(var(--aio-line)_1px,transparent_1px),linear-gradient(90deg,var(--aio-line)_1px,transparent_1px)] bg-[size:28px_28px] p-5 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-4"
                >
                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="ml-auto max-w-[85%] rounded-xl bg-aio-raised px-4 py-2.5 text-[14px] text-aio-ink"
                  >
                    {tab.prompt}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 }}
                    className="rounded-xl border border-aio-line bg-aio-bg/80 p-4 backdrop-blur"
                  >
                    <p className="mb-1 text-[12px] text-aio-muted">{assistant.name}</p>
                    <p className="text-[14px] leading-relaxed text-aio-ink/90">{tab.reply}</p>
                    <div className="mt-4 overflow-hidden rounded-lg border border-aio-line">
                      <div className="flex items-center justify-between border-b border-aio-line px-3 py-2 text-[12px] text-aio-text">
                        <span>{assistant.staged}</span>
                        <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-aio-bg">{assistant.approve}</span>
                      </div>
                      {tab.items.map((item, i) => (
                        <motion.div
                          key={item.path}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.6 + i * 0.12 }}
                          className="flex items-center justify-between gap-3 border-b border-aio-line px-3 py-2.5 text-[13px] last:border-b-0"
                        >
                          <span className="flex min-w-0 items-center gap-2 text-aio-ink">
                            <FileText className="h-3.5 w-3.5 shrink-0 text-aio-muted" />
                            <span className="truncate">{item.path}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5 text-[12px] text-aio-text">
                            <Check className="h-3 w-3 text-aio-success" />
                            {item.changes}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
