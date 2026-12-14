"use client";

import { motion } from "framer-motion";

import { AioSectionHeadProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

export default function AioSectionHead({ eyebrow, title, description, align = "left" }: AioSectionHeadProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("flex max-w-2xl flex-col gap-4", align === "center" && "mx-auto items-center text-center")}
    >
      {eyebrow && (
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-aio-accent">{eyebrow}</p>
      )}
      <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-aio-ink md:text-5xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-aio-text md:text-lg">{description}</p>}
    </motion.div>
  );
}
