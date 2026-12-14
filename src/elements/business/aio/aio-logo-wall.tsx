"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { AioLogoWallProps } from "@/interfaces/aio-interfaces";

const SLOTS = 6;
const SWAP_MS = 1800;

export default function AioLogoWall({ title, logos }: AioLogoWallProps) {
  // each slot shows one logo; every tick one slot blurs out and a spare logo blurs in
  const [visible, setVisible] = useState<number[]>(() => Array.from({ length: SLOTS }, (_, i) => i));

  useEffect(() => {
    if (logos.length <= SLOTS) return;
    const id = setInterval(() => {
      setVisible((cur) => {
        const spare = logos.map((_, i) => i).filter((i) => !cur.includes(i));
        const slot = Math.floor(Math.random() * SLOTS);
        const next = [...cur];
        next[slot] = spare[Math.floor(Math.random() * spare.length)];
        return next;
      });
    }, SWAP_MS);
    return () => clearInterval(id);
  }, [logos]);

  return (
    <section className="border-y border-aio-line">
      <div className="layout-standard max-w-[1240px] py-14">
        <p className="mb-10 text-center text-[13px] text-aio-text">{title}</p>
        <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {visible.map((logoIdx, slot) => (
            <div key={slot} className="flex-center relative h-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={logoIdx}
                  initial={{ opacity: 0, filter: "blur(8px)", scale: 0.96 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, filter: "blur(8px)", scale: 0.96 }}
                  transition={{ duration: 0.5 }}
                  className="flex-center h-full"
                >
                  <Image
                    src={logos[logoIdx].src}
                    alt={logos[logoIdx].alt}
                    className="h-7 w-auto max-w-[140px] object-contain opacity-70 brightness-0 invert"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
