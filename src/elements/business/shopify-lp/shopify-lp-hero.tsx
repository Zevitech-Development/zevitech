"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

import ShopifyLpOrbit from "@/elements/business/shopify-lp/shopify-lp-orbit";
import { useShopifyLpPackage } from "@/elements/business/shopify-lp/shopify-lp-package-context";
import ShopifyLpRotatingWord from "@/elements/business/shopify-lp/shopify-lp-rotating-word";
import { ShopifyLpHeroProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Desktop: a 1440x961 stage scaled to the section width (via --s), so every
 * element keeps the reference's proportions. Below lg the text flows normally
 * and only the subject + orbit scene is scaled.
 */

const STAGE_WIDTH = 1440;
const MAX_SCALE = 1.12;
const EASE = [0.2, 0.8, 0.2, 1] as const;
const STAR_PATH =
  "M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18, filter: "blur(12px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, delay, ease: EASE },
});

export default function ShopifyLpHero({
  eyebrow,
  titleLine1,
  titleLine2Lead,
  rotatingWords,
  titleLine2End,
  description,
  primaryCta,
  secondaryCta,
  formNote,
  orbit,
}: ShopifyLpHeroProps) {
  const { openForm } = useShopifyLpPackage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new ResizeObserver(([entry]) => {
      section.style.setProperty(
        "--s",
        String(Math.min(entry.contentRect.width / STAGE_WIDTH, MAX_SCALE)),
      );
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="quote"
        className="relative scroll-mt-20 overflow-hidden bg-shop-paper font-body lg:h-[calc(961px*var(--s))] lg:[--s:0.711] xl:[--s:1]"
      >
        <div className="relative flex flex-col items-center text-center lg:absolute lg:left-1/2 lg:top-0 lg:-ml-[720px] lg:block lg:h-[961px] lg:w-[1440px] lg:origin-top lg:[transform:scale(var(--s))]">
          {/* Copy */}
          <div className="flex flex-col items-center px-5 pt-10 md:pt-14 lg:contents">
            <motion.p
              {...rise(0.1)}
              className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-shop-text shadow-sm ring-1 ring-shop-line-soft lg:absolute lg:left-1/2 lg:top-[44px] lg:-translate-x-1/2"
            >
              {eyebrow}
            </motion.p>

            <h1 className="mt-6 text-shop-ink lg:absolute lg:inset-x-0 lg:top-[104px] lg:mt-0">
              <motion.span
                {...rise(0.25)}
                className="block text-[38px] font-semibold leading-[1] tracking-[-0.055em] xs:text-[42px] sm:text-[58px] md:text-[76px] lg:text-[102px] lg:leading-[94px]"
              >
                {titleLine1}
              </motion.span>
              <motion.span
                {...rise(0.42)}
                className="block whitespace-nowrap text-[38px] font-light italic leading-[1.1] tracking-[-0.05em] xs:text-[42px] sm:text-[58px] md:text-[76px] lg:text-[100px] lg:leading-[100px]"
              >
                {titleLine2Lead} <ShopifyLpRotatingWord words={rotatingWords} />{" "}
                {titleLine2End}
              </motion.span>
            </h1>

            <motion.p
              {...rise(0.62)}
              className="mx-auto mt-5 max-w-[460px] text-[16px] leading-[1.35] tracking-[-0.01em] text-shop-quiet lg:absolute lg:inset-x-0 lg:top-[318px] lg:mt-0 lg:max-w-[500px] lg:text-[16.5px]"
            >
              {description}
            </motion.p>

            <motion.div
              {...rise(0.78)}
              className="relative z-10 mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:absolute lg:inset-x-0 lg:top-[388px] lg:mt-0 lg:justify-center"
            >
              <button
                type="button"
                onClick={() => openForm("hero")}
                className="group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-shop-ink px-6 text-[15.5px] font-medium tracking-[-0.015em] text-white shadow-lg animation-standard hover:bg-shop-accent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-shop-tint-line"
              >
                {primaryCta}
                <ArrowRight
                  className="h-4 w-4 animation-standard group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href={secondaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-5 text-[15.5px] font-medium tracking-[-0.015em] text-shop-ink shadow-sm ring-1 ring-shop-line-soft animation-standard hover:ring-shop-hairline"
              >
                <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-shop-ink text-white">
                  <Phone className="h-[11px] w-[11px]" aria-hidden="true" />
                </span>
                {secondaryCta.label}
              </a>
            </motion.div>

            <motion.p
              {...rise(0.86)}
              className="mt-4 text-[12.5px] text-shop-quiet lg:absolute lg:inset-x-0 lg:top-[452px] lg:mt-0"
            >
              {formNote}
            </motion.p>
          </div>

          {/* Subject + orbit */}
          <div className="pointer-events-none relative mt-6 h-[308px] w-full overflow-hidden xs:h-[325px] sm:h-[365px] md:mt-8 md:h-[500px] lg:absolute lg:left-[300px] lg:top-[400px] lg:mt-0 lg:h-[561px] lg:w-[860px] lg:overflow-visible">
            <div className="absolute left-1/2 -top-[34px] -ml-[430px] h-[561px] w-[860px] origin-top scale-[.55] xs:scale-[.58] sm:scale-[.65] sm:-top-[40px] md:-top-[55px] md:scale-[.89] lg:left-0 lg:top-0 lg:ml-0 lg:scale-100">
              <ShopifyLpOrbit {...orbit} />
            </div>
          </div>

          {/* Desktop decoration */}
          <div className="hidden lg:block">
            <svg
              className="pointer-events-none absolute inset-0 h-[961px] w-[1440px]"
              viewBox="0 0 1440 961"
              fill="none"
              aria-hidden="true"
            >
              {[
                "M219 426C219 520 262 620 420 640",
                "M1216 528C1214 600 1176 660 1016 690",
              ].map((d, index) => (
                <g key={d}>
                  <motion.path
                    d={d}
                    className="stroke-shop-hairline"
                    strokeWidth={1.1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 1.3,
                      delay: 1.5 + index * 0.1,
                      ease: [0.5, 0, 0.2, 1],
                    }}
                  />
                  <path
                    d={d}
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    className={cn(
                      "stroke-shop-quiet [stroke-dasharray:26_600] animate-shop-dash motion-reduce:hidden",
                      index === 1 && "[animation-delay:4.4s]",
                    )}
                  />
                </g>
              ))}
            </svg>

            <motion.div
              initial={{
                opacity: 0,
                rotate: -16,
                x: -30,
                y: 20,
                scale: 0.86,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                rotate: -6,
                x: 0,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.1,
                delay: 1.05,
                ease: [0.2, 1.25, 0.35, 1],
              }}
              className="absolute left-[110px] top-[244px] h-[197px] w-[201px] text-left"
            >
              <div className="relative h-full w-full animate-shop-float rounded-[24px] bg-white shadow-xl ring-1 ring-shop-line-soft [animation-delay:2.2s] motion-reduce:animate-none">
                <span
                  className="absolute left-[30px] top-[31px] flex h-[33px] w-[33px] items-center justify-center gap-[2.4px] rounded-full bg-shop-soft"
                  aria-hidden="true"
                >
                  {[
                    "h-[5px] [animation-delay:-0.2s]",
                    "h-[11px] [animation-delay:-0.5s]",
                    "h-[16px] [animation-delay:-0.1s]",
                    "h-[11px] [animation-delay:-0.7s]",
                    "h-[5px] [animation-delay:-0.35s]",
                  ].map((bar) => (
                    <span
                      key={bar}
                      className={cn(
                        "w-[2px] rounded-full bg-shop-ink animate-shop-eq motion-reduce:animate-none",
                        bar,
                      )}
                    />
                  ))}
                </span>
                <p className="absolute left-[31px] top-[83px] text-[17.5px] font-medium leading-[20.5px] tracking-[-0.025em] text-shop-ink">
                  {orbit.leftNote.title[0]}
                  <br />
                  {orbit.leftNote.title[1]}
                </p>
                <p className="absolute left-[31px] top-[134px] text-[13.5px] leading-[17px] tracking-[-0.01em] text-shop-quiet">
                  {orbit.leftNote.text[0]}
                  <br />
                  {orbit.leftNote.text[1]}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                rotate: 18,
                x: 30,
                y: 20,
                scale: 0.86,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                rotate: 8,
                x: 0,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.1,
                delay: 1.2,
                ease: [0.2, 1.25, 0.35, 1],
              }}
              className="absolute left-[1137px] top-[346px] h-[185px] w-[187px] text-left"
            >
              <div className="relative h-full w-full animate-shop-float rounded-[22px] bg-white shadow-xl ring-1 ring-shop-line-soft [animation-delay:2.6s] [animation-duration:6.8s] motion-reduce:animate-none">
                <span
                  className="absolute left-[30px] top-[26px] flex"
                  aria-hidden="true"
                >
                  {orbit.noteStores.map((store) => (
                    <span
                      key={store.name}
                      className="relative -mr-2 h-[30px] w-[30px] overflow-hidden rounded-full ring-2 ring-white"
                    >
                      <Image
                        src={store.image}
                        alt=""
                        fill
                        sizes="30px"
                        className="object-cover object-top"
                      />
                    </span>
                  ))}
                  <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white text-[17px] font-light text-shop-ink shadow-md ring-2 ring-white">
                    +
                  </span>
                </span>
                <p className="absolute left-[27px] top-[81px] text-[17.5px] font-medium leading-[20.5px] tracking-[-0.025em] text-shop-ink">
                  {orbit.rightNote.title[0]}
                  <br />
                  {orbit.rightNote.title[1]}
                </p>
                <p className="absolute left-[25px] top-[129px] text-[13.5px] leading-[17px] tracking-[-0.01em] text-shop-quiet">
                  {orbit.rightNote.text[0]}
                  <br />
                  {orbit.rightNote.text[1]}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 1, ease: [0.2, 1.3, 0.4, 1] }}
              className="absolute left-[1265px] top-[145px] h-[90px] w-[90px]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 90 90"
                className="h-full w-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none"
              >
                <defs>
                  <path
                    id="shop-badge-circle"
                    d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
                  />
                </defs>
                <text className="fill-shop-ink text-[8.2px] font-semibold tracking-[0.2em]">
                  <textPath href="#shop-badge-circle" textLength="222">
                    {orbit.badge}
                  </textPath>
                </text>
              </svg>
              <svg
                viewBox="-15 -15 30 30"
                className="absolute left-[30.5px] top-[30.5px] h-[29px] w-[29px] animate-shop-twinkle motion-reduce:animate-none"
              >
                <path d={STAR_PATH} className="fill-shop-ink" />
              </svg>
            </motion.div>

            <motion.div
              {...rise(1.25)}
              className="absolute left-[84px] top-[711px] text-left"
            >
              <span className="block h-0.5 w-[29px] rounded-full bg-shop-hairline" />
              <p className="mt-[14px] text-[15.5px] leading-[19.5px] tracking-[-0.01em] text-shop-quiet">
                {orbit.cornerLeft[0]}
                <br />
                {orbit.cornerLeft[1]}
              </p>
              <span className="mt-[17px] flex" aria-hidden="true">
                {[...orbit.tiles, ...orbit.noteStores]
                  .slice(0, 4)
                  .map((store, index) => (
                    <motion.span
                      key={`${store.name}-${index}`}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 1.4 + index * 0.08,
                        ease: [0.2, 1.4, 0.4, 1],
                      }}
                      className="relative -mr-2 h-8 w-8 overflow-hidden rounded-full ring-[2.5px] ring-shop-paper"
                    >
                      <Image
                        src={store.image}
                        alt=""
                        fill
                        sizes="32px"
                        className="object-cover object-top"
                      />
                    </motion.span>
                  ))}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xl font-light text-shop-ink shadow-md ring-[2.5px] ring-shop-paper">
                  +
                </span>
              </span>
            </motion.div>

            <svg
              viewBox="-11 -12 22 24"
              className="absolute left-[1271px] top-[751px] h-6 w-[22px] animate-shop-twinkle motion-reduce:animate-none"
              aria-hidden="true"
            >
              <path
                d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
                className="fill-shop-ink"
              />
            </svg>
            <motion.span
              {...rise(1.25)}
              className="absolute left-[1224px] top-[794px] block h-0.5 w-7 rounded-full bg-shop-hairline"
            />
            <motion.p
              {...rise(1.3)}
              className="absolute left-[1270px] top-[790px] text-left text-[16.2px] leading-[18.5px] tracking-[-0.01em] text-shop-quiet"
            >
              {orbit.cornerRight[0]}
              <br />
              {orbit.cornerRight[1]}
            </motion.p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
