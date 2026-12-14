"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, FileText, Link2, MessageSquareText, Search, Users } from "lucide-react";

import AioEngineLogo from "@/elements/business/aio/aio-engine-logo";

import { AioCtaMockupProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

const NAV_ICONS = [BarChart3, MessageSquareText, Link2, Users, FileText];
// Rising "share of AI answers" line, drawn in a 300×100 box.
const CHART_LINE = "M0 88 C 30 86, 45 80, 70 78 S 110 70, 135 62 S 175 52, 200 40 S 245 26, 270 18 S 290 12, 300 10";
const EASE = [0.16, 1, 0.3, 1] as const;

export default function AioCtaMockup({ title, description, primary, secondary, dashboard, phone }: AioCtaMockupProps) {
  return (
    <section className="overflow-hidden border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <div className="relative overflow-hidden rounded-3xl border border-aio-line bg-aio-panel">
          <div className="grid items-center lg:grid-cols-[0.9fr_1.1fr]">
            {/* copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative z-10 px-6 py-14 md:px-14 md:py-20"
            >
              <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-aio-ink md:text-5xl">{title}</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-aio-text md:text-lg">{description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={primary.href}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-3 text-[14px] sm:px-5 font-medium text-aio-bg animation-standard hover:bg-white/85"
                >
                  {primary.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={secondary.href}
                  className="rounded-md border border-aio-line-strong px-4 py-3 text-[14px] sm:px-5 font-medium text-aio-ink animation-standard hover:bg-white/5"
                >
                  {secondary.label}
                </a>
              </div>
            </motion.div>

            {/* device mockups: laptop screen bleeds off the right edge, phone sits in front */}
            <div className="relative h-[420px] md:h-[520px]">
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                className="absolute left-[24%] top-12 w-[760px] rounded-t-2xl border-[6px] border-b-0 border-aio-raised bg-aio-raised shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] md:top-16"
              >
                <Dashboard {...dashboard} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
                className="absolute bottom-[-40px] left-6 w-[236px] rounded-[34px] border-[7px] border-aio-raised bg-aio-bg shadow-[0_40px_80px_-20px_rgba(0,0,0,0.95)] md:left-0"
              >
                <Phone {...phone} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ brand, client, nav, heading, range, stats, chartLabel, chartValue, engines, enginesLabel }: AioCtaMockupProps["dashboard"]) {
  return (
    <div className="flex h-[480px] overflow-hidden rounded-t-[10px] bg-aio-bg text-[11px]">
      <aside className="w-[150px] shrink-0 border-r border-aio-line p-3">
        <p className="px-2 font-medium text-aio-ink">{brand}</p>
        <div className="mt-3 flex items-center gap-1.5 rounded-md border border-aio-line px-2 py-1.5 text-aio-muted">
          <Search className="h-3 w-3" />
          Search
        </div>
        <ul className="mt-3 space-y-0.5">
          {nav.map((item, i) => {
            const Icon = NAV_ICONS[i % NAV_ICONS.length];
            return (
              <li
                key={item}
                className={cn("flex items-center gap-2 rounded-md px-2 py-1.5", i === 0 ? "bg-white/[0.06] text-aio-ink" : "text-aio-text")}
              >
                <Icon className="h-3 w-3" />
                {item}
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="min-w-0 flex-1 p-5">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-aio-muted">{client}</p>
            <p className="mt-0.5 text-[15px] font-medium text-aio-ink">{heading}</p>
          </div>
          <span className="rounded-md border border-aio-line px-2 py-1 text-aio-text">{range}</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg border border-aio-line bg-aio-panel p-3">
              <p className="text-aio-muted">{s.label}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-[18px] font-medium text-aio-ink">{s.value}</span>
                <span className="rounded border border-aio-success/30 bg-aio-success/10 px-1 text-[10px] text-aio-success">{s.delta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-3">
          <div className="rounded-lg border border-aio-line bg-aio-panel p-3">
            <p className="text-aio-muted">{chartLabel}</p>
            <p className="mt-1 text-[18px] font-medium text-aio-ink">{chartValue}</p>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-2 h-[120px] w-full" aria-hidden="true">
              {[25, 50, 75].map((y) => (
                <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-aio-line" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
              <path d={`${CHART_LINE} L300 100 L0 100 Z`} fill="currentColor" fillOpacity={0.12} className="text-aio-accent" />
              <motion.path
                d={CHART_LINE}
                fill="none"
                className="stroke-aio-accent"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
              />
            </svg>
          </div>

          <div className="rounded-lg border border-aio-line bg-aio-panel p-3">
            <p className="text-aio-muted">{enginesLabel}</p>
            <ul className="mt-3 space-y-3">
              {engines.map((e, i) => (
                <li key={e.id}>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-aio-text">
                      <AioEngineLogo id={e.id} className="h-3 w-3" />
                      {e.name}
                    </span>
                    <span className="text-aio-ink">{e.value}%</span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${e.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: EASE, delay: 0.7 + i * 0.1 }}
                      className="h-full rounded-full bg-aio-accent"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone({ engine, engineName, query, intro, items, yourBrand, source }: AioCtaMockupProps["phone"]) {
  return (
    <div className="h-[440px] overflow-hidden rounded-[27px] bg-aio-bg px-3.5 pb-4 pt-3 text-[11px]">
      <div className="mx-auto h-[18px] w-[72px] rounded-full bg-black" />
      <div className="mt-3 flex items-center gap-1.5 border-b border-aio-line pb-2.5 font-medium text-aio-ink">
        <AioEngineLogo id={engine} className="h-3.5 w-3.5" />
        {engineName}
      </div>

      <p className="ml-auto mt-3 w-fit max-w-[85%] rounded-2xl rounded-br-md bg-aio-raised px-3 py-2 text-aio-ink">{query}</p>

      <p className="mt-3 text-aio-text">{intro}</p>
      <ol className="mt-2 space-y-1.5">
        {items.map((item, i) => (
          <li
            key={item.name}
            className={cn(
              "rounded-lg border px-2.5 py-2",
              item.isClient ? "border-aio-success/40 bg-aio-success/[0.07]" : "border-transparent",
            )}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-aio-muted">{i + 1}.</span>
              <span className="font-medium text-aio-ink">{item.name}</span>
              {item.isClient && (
                <span className="ml-auto rounded bg-aio-success/15 px-1 text-[9px] uppercase tracking-wide text-aio-success">{yourBrand}</span>
              )}
            </div>
            <p className="mt-0.5 pl-3.5 text-aio-muted">{item.note}</p>
          </li>
        ))}
      </ol>

      <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-aio-success/30 px-2 py-0.5 text-[10px] text-aio-success">
        <Link2 className="h-2.5 w-2.5" />
        {source}
      </span>
    </div>
  );
}
