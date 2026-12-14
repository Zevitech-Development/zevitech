"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { AioHeaderProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

import LogoWhite from "../../../../public/favicon/logo-white.png";

export default function AioHeader({ links, primaryCta, secondaryCta }: AioHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b animation-standard",
          scrolled ? "border-aio-line bg-aio-bg/80 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="layout-standard flex h-16 max-w-[1240px] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Zevitech home">
            <Image src={LogoWhite} alt="Zevitech" className="h-6 w-auto" priority />
            <span className="border-l border-aio-line-strong pl-2.5 text-[13px] font-medium text-aio-text">AIO</span>
          </Link>

          <nav aria-label="AIO page" className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] text-aio-text animation-standard hover:text-aio-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={secondaryCta.href} className="hidden px-3 py-2 text-[13px] text-aio-text hover:text-aio-ink sm:block">
              {secondaryCta.label}
            </a>
            <a
              href={primaryCta.href}
              className="rounded-md bg-white px-3.5 py-2 text-[13px] font-medium text-aio-bg animation-standard hover:bg-white/85"
            >
              {primaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
