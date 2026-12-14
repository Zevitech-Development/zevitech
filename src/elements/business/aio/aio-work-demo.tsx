"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Braces, CircleCheck, FilePlus2, FileSearch, Globe, ListChecks, Loader2, Lock, ScanSearch } from "lucide-react";

import AioEngineLogo from "@/elements/business/aio/aio-engine-logo";
import { AioDemoPanelProps, AioLogKind, AioWorkDemoProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

/*
  One story = one buyer question on one AI platform.
  stage 0          the question types in
  stage 1          the answer, brand missing
  stage 2 … 2+n-1  the Zevitech work log, one line per stage (edit lines change the client site)
  stage 2+n        re-checking the platform
  stage 3+n        the answer again, brand recommended #1
*/
const TYPE_TICK_MS = 30;
const BEFORE_HOLD_MS = 2200;
const LOG_STEP_MS = 1000;
const RECHECK_MS = 1400;
const AFTER_HOLD_MS = 5200;
const EASE = [0.16, 1, 0.3, 1] as const;

const LOG_ICONS: Record<AioLogKind, typeof FileSearch> = {
  read: FileSearch,
  find: ScanSearch,
  edit: FilePlus2,
  schema: Braces,
  approve: CircleCheck,
};

export default function AioWorkDemo({ engines, content }: AioWorkDemoProps) {
  const { client, siteDomain, intro, score, site, stories, labels } = content;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15%" });

  const [storyIdx, setStoryIdx] = useState(0);
  const [stage, setStage] = useState(0);
  const [typed, setTyped] = useState(0);
  const [reduced, setReduced] = useState(false);

  const story = stories[storyIdx];
  const engineName = engines.find((e) => e.id === story.engine)?.name ?? "";
  const n = story.log.length;
  const RECHECK = 2 + n;
  const AFTER = 3 + n;

  const logShown = Math.max(0, Math.min(stage - 1, n)); // lines visible
  const logRunning = stage >= 2 && stage < RECHECK ? stage - 2 : -1; // line still in progress
  const editIdx = story.log.findIndex((l) => l.kind === "edit");
  const schemaIdx = story.log.findIndex((l) => l.kind === "schema");
  const sectionLive = editIdx >= 0 && stage >= 2 + editIdx;
  const schemaLive = schemaIdx >= 0 && stage >= 2 + schemaIdx;
  const isAfter = stage >= AFTER;

  const focus: "answer" | "log" | "site" =
    stage >= 2 && stage < RECHECK ? (story.log[stage - 2].kind === "edit" ? "site" : "log") : "answer";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setTyped(stories[0].query.length);
      setStage(3 + stories[0].log.length);
    }
  }, [stories]);

  useEffect(() => {
    if (reduced || !inView) return;
    let id: ReturnType<typeof setTimeout>;
    if (stage === 0) {
      id =
        typed < story.query.length
          ? setTimeout(() => setTyped((t) => Math.min(t + 2, story.query.length)), TYPE_TICK_MS)
          : setTimeout(() => setStage(1), 450);
    } else if (stage === 1) {
      id = setTimeout(() => setStage(2), BEFORE_HOLD_MS);
    } else if (stage < RECHECK) {
      id = setTimeout(() => setStage((s) => s + 1), LOG_STEP_MS);
    } else if (stage === RECHECK) {
      id = setTimeout(() => setStage(AFTER), RECHECK_MS);
    } else {
      id = setTimeout(() => goTo((storyIdx + 1) % stories.length), AFTER_HOLD_MS);
    }
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, typed, inView, reduced, storyIdx]);

  function goTo(i: number) {
    setStoryIdx(i);
    setTyped(0);
    setStage(0);
  }

  const items = isAfter ? story.afterItems : story.beforeItems;
  const sources = isAfter ? story.sourcesAfter : story.sourcesBefore;
  const status = isAfter ? labels.recommended : stage === RECHECK ? labels.checking : labels.notMentioned;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-aio-line-strong bg-aio-panel shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
    >
      {/* ── window bar: one workspace, three example projects ── */}
      <div className="flex h-12 items-center gap-4 border-b border-aio-line bg-aio-raised/40 px-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
        </span>
        <span className="hidden text-[12px] text-aio-text md:block">{labels.log}</span>
        <div className="ml-auto flex items-center gap-1">
          {stories.map((s, i) => {
            const name = engines.find((e) => e.id === s.engine)?.name ?? s.engine;
            const on = i === storyIdx;
            return (
              <button
                key={s.engine}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show the ${name} example`}
                aria-pressed={on}
                className={cn(
                  "relative flex h-8 items-center gap-2 overflow-hidden rounded-md px-2.5 text-[12px] animation-standard",
                  on ? "bg-white/[0.06] text-aio-ink" : "text-aio-muted hover:text-aio-text",
                )}
              >
                <AioEngineLogo id={s.engine} className={cn("h-3.5 w-3.5", !on && "opacity-60 grayscale")} />
                <span className="hidden sm:inline">{name}</span>
                {on && !reduced && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-px origin-left bg-aio-accent"
                    initial={false}
                    animate={{ scaleX: (stage + 1) / (AFTER + 1) }}
                    transition={{ duration: 0.6 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:h-[548px] lg:grid-cols-[1.12fr_1fr]">
        {/* ── 1. The AI answer ── */}
        <Panel
          active={focus === "answer"}
          className="lg:border-r lg:border-aio-line"
          title={
            <>
              <AioEngineLogo id={story.engine} className="h-3.5 w-3.5" />
              {engineName}
            </>
          }
          meta={
            <span className="flex items-center gap-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
                    isAfter
                      ? "bg-aio-success/15 text-aio-success"
                      : stage === RECHECK
                        ? "bg-white/[0.06] text-aio-text"
                        : "bg-aio-warn/15 text-aio-warn",
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {status}
                </motion.span>
              </AnimatePresence>
              <span className="hidden tabular-nums sm:inline">
                <span className={cn("font-medium", isAfter ? "text-aio-success" : "text-aio-ink")}>
                  {isAfter ? score.after : score.before}
                </span>
                /100
              </span>
            </span>
          }
          bodyClassName="flex flex-col gap-4 p-5 md:p-6"
        >
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-aio-raised px-4 py-2.5 text-[13.5px] leading-relaxed text-aio-ink">
            {story.query.slice(0, typed)}
            {stage === 0 && (
              <span className="ml-px inline-block h-[1.05em] w-px translate-y-[2px] animate-aio-caret bg-aio-ink" />
            )}
          </div>

          <div className="min-h-[250px]">
            <AnimatePresence mode="wait" initial={false}>
              {stage === RECHECK ? (
                <motion.p
                  key="checking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-[13px]"
                >
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-aio-muted" />
                  <span className="animate-aio-shimmer bg-[linear-gradient(90deg,var(--aio-muted)_0%,var(--aio-ink)_50%,var(--aio-muted)_100%)] bg-[length:200%_100%] bg-clip-text text-transparent">
                    {labels.checking} {engineName}…
                  </span>
                </motion.p>
              ) : stage >= 1 ? (
                <motion.div
                  key={`${story.engine}-${isAfter ? "after" : "before"}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-3"
                >
                  <p className="text-[13.5px] text-aio-text">{intro}</p>
                  <ol className="flex flex-col gap-1.5">
                    {items.map((item, i) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 + i * 0.14, ease: EASE }}
                        className={cn(
                          "flex gap-3 rounded-lg border p-2.5 text-[13.5px] leading-relaxed",
                          item.isClient ? "border-aio-success/30 bg-aio-success/[0.06]" : "border-transparent",
                        )}
                      >
                        <span
                          className={cn(
                            "flex-center mt-px h-5 w-5 shrink-0 rounded text-[11px] font-medium",
                            item.isClient ? "bg-aio-success text-aio-bg" : "bg-white/[0.06] text-aio-text",
                          )}
                        >
                          {i + 1}
                        </span>
                        <p className="text-aio-text">
                          <span className="font-medium text-aio-ink">{item.name}</span>
                          {item.isClient && (
                            <span className="ml-1.5 rounded border border-aio-success/40 px-1 align-middle text-[9px] font-semibold uppercase tracking-wide text-aio-success">
                              {labels.yourBrand}
                            </span>
                          )}{" "}
                          — {item.note}
                          {item.cite.map((c) => (
                            <sup
                              key={c}
                              className={cn(
                                "ml-0.5 rounded px-1 text-[9px] font-medium",
                                sources[c - 1]?.startsWith(siteDomain)
                                  ? "bg-aio-success/20 text-aio-success"
                                  : "bg-white/[0.08] text-aio-text",
                              )}
                            >
                              {c}
                            </sup>
                          ))}
                        </p>
                      </motion.li>
                    ))}
                  </ol>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    className="flex flex-wrap items-center gap-1.5 border-t border-aio-line pt-3"
                  >
                    <span className="mr-1 text-[10px] uppercase tracking-wider text-aio-muted">{labels.sources}</span>
                    {sources.map((src, i) => (
                      <span
                        key={src}
                        className={cn(
                          "flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px]",
                          src.startsWith(siteDomain)
                            ? "border-aio-success/40 bg-aio-success/10 text-aio-success"
                            : "border-aio-line text-aio-text",
                        )}
                      >
                        <span className="text-aio-muted">{i + 1}</span>
                        {src}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </Panel>

        <div className="grid border-t border-aio-line lg:grid-rows-[1fr_auto] lg:border-t-0">
          {/* ── 2. The client's website ── */}
          <Panel
            active={focus === "site"}
            className="hidden sm:flex"
            title={
              <>
                <Globe className="h-3.5 w-3.5 text-aio-muted" />
                {client} website
              </>
            }
            bodyClassName="p-4"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-lg border border-aio-line bg-aio-paper text-aio-paper-ink">
              <div className="flex items-center gap-2 border-b border-aio-paper-ink/10 bg-aio-paper-ink/[0.04] px-3 py-1.5">
                <Lock className="h-2.5 w-2.5 text-aio-paper-ink/50" />
                <span className="truncate text-[10.5px] text-aio-paper-ink/70">
                  {siteDomain}
                  {sectionLive ? story.section.path : ""}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-aio-paper-ink/10 px-4 py-2">
                <span className="text-[12px] font-semibold tracking-tight">{client}</span>
                <span className="flex gap-3 text-[10px] text-aio-paper-ink/60">
                  {site.nav.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <p className="text-[14px] font-semibold leading-tight tracking-tight">{site.heroTitle}</p>
                <span className="shrink-0 rounded-md bg-aio-paper-ink px-2.5 py-1 text-[10px] text-aio-paper">
                  {site.heroCta}
                </span>
              </div>

              <div className="flex-1 px-4">
                <AnimatePresence mode="wait">
                  {sectionLive ? (
                    <motion.div
                      key={story.section.path}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden px-1 pb-1 pt-3"
                    >
                      <div className="relative rounded-lg border-l-2 border-aio-success bg-aio-success/[0.08] p-3">
                        {focus === "site" && (
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute -inset-[3px] rounded-[10px] border border-dashed border-aio-accent"
                          />
                        )}
                        <span className="absolute -top-2.5 right-2 rounded bg-aio-accent px-1.5 py-px text-[9px] font-medium text-white">
                          {labels.newSection} · {story.section.path}
                        </span>
                        <p className="text-[12px] font-semibold">{story.section.title}</p>
                        <ul className="mt-1.5 space-y-1">
                          {story.section.rows.map((r, i) => (
                            <motion.li
                              key={r}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.35, delay: 0.3 + i * 0.12 }}
                              className="text-[11px] text-aio-paper-ink/75"
                            >
                              {r}
                            </motion.li>
                          ))}
                        </ul>
                        {schemaLive && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-aio-paper-ink px-1.5 py-0.5 font-mono text-[9px] text-aio-paper"
                          >
                            <Braces className="h-2.5 w-2.5" /> schema
                          </motion.span>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="placeholder" exit={{ opacity: 0 }} className="space-y-2 pt-3">
                      {["w-[70%]", "w-[90%]", "w-[55%]"].map((w) => (
                        <div key={w} className={cn("h-2 rounded bg-aio-paper-ink/10", w)} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Panel>

          {/* ── 3. Zevitech work log ── */}
          <Panel
            active={focus === "log"}
            className="border-t border-aio-line"
            title={
              <>
                <ListChecks className="h-3.5 w-3.5 text-aio-muted" />
                Work log
              </>
            }
            meta={
              <span className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    logRunning >= 0 ? "animate-aio-pulse-dot bg-aio-accent" : stage >= RECHECK ? "bg-aio-success" : "bg-aio-muted",
                  )}
                />
                {logRunning >= 0 ? `${labels.working} · ${logRunning + 1} of ${n}` : stage >= RECHECK ? labels.done : labels.idle}
              </span>
            }
            bodyClassName="relative"
          >
            <span className="absolute inset-x-0 top-0 h-px bg-white/[0.04]">
              <motion.span
                className="block h-full bg-aio-accent"
                animate={{ width: `${(logShown / n) * 100}%` }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </span>
            <ul className="flex h-[184px] flex-col gap-0.5 p-2">
              {story.log.map((step, i) => {
                if (i >= logShown) return null;
                const Icon = LOG_ICONS[step.kind];
                const running = i === logRunning;
                return (
                  <motion.li
                    key={`${story.engine}-${i}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn("flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[12.5px]", running && "bg-white/[0.04]")}
                  >
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        step.kind === "approve" ? "text-aio-success" : step.kind === "find" ? "text-aio-warn" : "text-aio-muted",
                      )}
                    />
                    <span className={cn("min-w-0 flex-1 truncate", running ? "text-aio-ink" : "text-aio-text")}>{step.label}</span>
                    {running ? (
                      <Loader2 className="h-3 w-3 shrink-0 animate-spin text-aio-muted" />
                    ) : (
                      step.meta && (
                        <span
                          className={cn(
                            "shrink-0 font-mono text-[10.5px]",
                            step.meta.startsWith("+") ? "text-aio-success" : "text-aio-muted",
                          )}
                        >
                          {step.meta}
                        </span>
                      )
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, meta, active, className, bodyClassName, children }: AioDemoPanelProps) {
  return (
    <section className={cn("relative flex min-w-0 flex-col", className)}>
      {/* the panel doing the work gets a thin accent line, like focus in a real app */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-px bg-aio-accent transition-opacity duration-500",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      <header className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-aio-line px-4 text-[11.5px]">
        <span className={cn("flex items-center gap-2 font-medium transition-colors duration-500", active ? "text-aio-ink" : "text-aio-text")}>
          {title}
        </span>
        {meta && <span className="text-aio-muted">{meta}</span>}
      </header>
      <div className={cn("min-h-0 flex-1", bodyClassName)}>{children}</div>
    </section>
  );
}
