"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Marquee from "react-fast-marquee";
import { ArrowRight, ArrowUp } from "lucide-react";

import { MagneticButton } from "@/components/ui/magnetic-button";

import { AioFooterProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

import LogoWhite from "../../../../public/favicon/logo-white.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILL =
  "rounded-full border border-aio-line-strong bg-gradient-to-b from-white/[0.05] to-white/[0.01] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_30px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-300 hover:border-white/25 hover:from-white/[0.09] hover:text-aio-ink";

export default function AioFooter({ wordmark, marquee, title, primary, links, copyright, locations, backToTop }: AioFooterProps) {
  const wrapper = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".aio-footer-wordmark",
        { yPercent: 25, scale: 0.85, opacity: 0 },
        { yPercent: 0, scale: 1, opacity: 1, ease: "power1.out", scrollTrigger: { trigger: wrapper.current, start: "top 80%", end: "bottom bottom", scrub: 1 } },
      );
      gsap.fromTo(
        ".aio-footer-rise",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: wrapper.current, start: "top 45%", end: "bottom bottom", scrub: 1 } },
      );
    },
    { scope: wrapper },
  );

  return (
    // Curtain reveal: the footer is fixed behind the page and only shows through this clipped box.
    <div ref={wrapper} className="relative h-svh w-full [clip-path:polygon(0%_0,100%_0%,100%_100%,0_100%)]">
      <footer className="fixed bottom-0 left-0 flex h-svh w-full flex-col justify-between overflow-hidden bg-aio-bg text-aio-text">
        {/* faint grid, faded at top and bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
        />

        {/* giant outlined wordmark */}
        <div
          aria-hidden="true"
          className="aio-footer-wordmark pointer-events-none absolute -bottom-[4vh] left-1/2 -translate-x-1/2 select-none whitespace-nowrap bg-gradient-to-b from-white/[0.12] to-transparent to-60% bg-clip-text font-heading text-[19vw] leading-[0.75] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
        >
          {wordmark}
        </div>

        {/* service marquee */}
        <div className="relative z-10 mt-20 border-y border-aio-line bg-aio-bg/60 py-4 backdrop-blur-md">
          <Marquee speed={35} autoFill>
            {marquee.map((item) => (
              <span key={item} className="flex items-center gap-10 px-5 text-xs font-medium uppercase tracking-[0.3em] text-aio-muted">
                {item}
                <span className="text-aio-accent">✦</span>
              </span>
            ))}
          </Marquee>
        </div>

        {/* centre */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6">
          <h2 className="aio-footer-rise mb-10 bg-gradient-to-b from-aio-ink to-aio-ink/40 bg-clip-text text-center text-5xl font-medium leading-[1.05] tracking-[-0.03em] text-transparent md:text-7xl lg:text-8xl">
            {title}
          </h2>
          <div className="aio-footer-rise flex w-full flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-4">
              {primary.map((p, i) => (
                <MagneticButton
                  key={p.label}
                  href={p.href}
                  className={cn(
                    "gap-2 px-8 py-4 text-sm font-medium md:text-base",
                    i === 0 ? "rounded-full bg-white text-aio-bg hover:bg-white/85" : cn(PILL, "text-aio-ink"),
                  )}
                >
                  {p.label}
                  {i === 0 && <ArrowRight className="h-4 w-4" />}
                </MagneticButton>
              ))}
            </div>
            <nav aria-label="Legal" className="flex flex-wrap justify-center gap-3">
              {links.map((l) => (
                <Link key={l.label} href={l.href} className={cn(PILL, "px-5 py-2.5 text-xs md:text-sm")}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* bottom bar */}
        <div className="relative z-20 flex w-full flex-col items-center justify-between gap-5 px-6 pb-8 md:flex-row md:px-12">
          <div className="order-2 flex items-center gap-3 text-xs text-aio-muted md:order-1">
            <Image src={LogoWhite} alt="Zevitech" className="h-5 w-auto" />
            <span>
              © {new Date().getFullYear()} {copyright}
            </span>
          </div>
          <span className={cn(PILL, "order-1 cursor-default px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] md:order-2")}>
            {locations}
          </span>
          <MagneticButton
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            ariaLabel={backToTop}
            className={cn(PILL, "group order-3 h-12 w-12 text-aio-muted")}
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
          </MagneticButton>
        </div>
      </footer>
    </div>
  );
}
