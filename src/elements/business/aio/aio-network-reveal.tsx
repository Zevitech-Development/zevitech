"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { AioNetworkRevealProps } from "@/interfaces/aio-interfaces";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AioNetworkReveal({ text }: AioNetworkRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const words = text.split(" ");

  // scroll-scrubbed word reveal
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      tl.fromTo(
        ".aio-word",
        { opacity: 0.12, filter: "blur(10px)" },
        { opacity: 1, filter: "blur(0px)", stagger: 0.08, ease: "none" },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="how-it-works" className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <h2 className="relative mx-auto max-w-4xl px-6 text-center text-4xl font-medium leading-[1.12] tracking-[-0.03em] text-aio-ink md:text-6xl">
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map((word, i) => (
              <span key={i} className="aio-word inline-block whitespace-pre">
                {word}{" "}
              </span>
            ))}
          </span>
        </h2>
      </div>
    </section>
  );
}
