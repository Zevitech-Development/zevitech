"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import { ShopifyLpRotatingWordProps } from "@/interfaces/shopify-lp-interfaces";

const INTERVAL_MS = 2800;
const LETTER_STAGGER = 0.035;

// The outgoing word blurs away as one piece; the incoming word's letters come
// into focus one after another, left to right.
const wordVariants: Variants = {
  enter: {},
  center: { transition: { staggerChildren: LETTER_STAGGER } },
  exit: {
    opacity: 0,
    y: "-0.12em",
    filter: "blur(10px)",
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
};

const letterVariants: Variants = {
  enter: { opacity: 0, y: "0.28em", filter: "blur(12px)" },
  center: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] },
  },
};

export default function ShopifyLpRotatingWord({
  words,
}: ShopifyLpRotatingWordProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number>();
  const sizerRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const word = words[index];

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [reduceMotion, words.length]);

  // Measure the next word so the text after it glides instead of jumping.
  useEffect(() => {
    if (sizerRef.current) setWidth(sizerRef.current.offsetWidth);
  }, [word]);

  return (
    <motion.span
      animate={{ width: width ?? "auto" }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="relative -mr-[0.12em] inline-block whitespace-nowrap align-bottom text-shop-accent"
    >
      <span className="sr-only">{words.join(", ")}</span>
      <span
        ref={sizerRef}
        aria-hidden="true"
        className="invisible absolute left-0 top-0 pr-[0.12em]"
      >
        {word}
      </span>
      {reduceMotion ? (
        <span aria-hidden="true" className="inline-block pr-[0.12em]">
          {word}
        </span>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={word}
            aria-hidden="true"
            variants={wordVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="inline-block pr-[0.12em]"
          >
            {Array.from(word).map((letter, letterIndex) => (
              <motion.span
                key={`${letter}-${letterIndex}`}
                variants={letterVariants}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      )}
    </motion.span>
  );
}
