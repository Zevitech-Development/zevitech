"use client";

import { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import AioSectionHead from "@/elements/business/aio/aio-section-head";
import { AioResultsProps } from "@/interfaces/aio-interfaces";

export default function AioResults({ eyebrow, title, description, results, prevLabel, nextLabel }: AioResultsProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="results" className="border-t border-aio-line py-28 md:py-36">
      <div className="layout-standard max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <AioSectionHead eyebrow={eyebrow} title={title} description={description} />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={prevLabel}
              className="flex-center h-10 w-10 rounded-md border border-aio-line-strong text-aio-ink animation-standard hover:bg-white/[0.06]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={nextLabel}
              className="flex-center h-10 w-10 rounded-md border border-aio-line-strong text-aio-ink animation-standard hover:bg-white/[0.06]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={emblaRef} className="mt-12 overflow-hidden">
          <div className="flex gap-5">
            {results.map((r, i) => (
              <motion.article
                key={r.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group flex min-w-0 shrink-0 grow-0 basis-[85%] flex-col overflow-hidden rounded-2xl border border-aio-line bg-aio-panel md:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-40px)/3)]"
              >
                {/* photo band on top, fading into the card so the text below sits on a plain panel */}
                <div className="relative h-44 overflow-hidden">
                  {r.image && (
                    <Image
                      src={r.image.src}
                      alt={r.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw"
                      className="object-cover opacity-70 transition-[transform,opacity] duration-700 ease-out group-hover:scale-105 group-hover:opacity-90"
                    />
                  )}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-aio-panel via-aio-panel/30 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col px-7 pb-7">
                  <p className="text-6xl font-medium tracking-[-0.04em] text-aio-ink">{r.value}</p>
                  <p className="mt-3 text-lg text-aio-ink">{r.label}</p>
                  <p className="mt-1 text-sm text-aio-text">{r.meta}</p>
                  <div className="mt-auto pt-6">
                    <p className="border-t border-aio-line pt-4 text-[13px] text-aio-muted">{r.person}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
