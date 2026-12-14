"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { MagneticButtonProps } from "@/interfaces/common-interfaces";
import { cn } from "@/lib/utils";

/** A link or button that leans toward the cursor and springs back when it leaves. */
export function MagneticButton({ href, onClick, className, ariaLabel, children }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * 0.3, y: y * 0.3, scale: 1.04, ease: "power2.out", duration: 0.4 });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, scale: 1, ease: "elastic.out(1, 0.35)", duration: 1.1 });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(el);
    };
  }, []);

  const classes = cn("inline-flex cursor-pointer items-center justify-center", className);
  return href ? (
    <a ref={ref} href={href} aria-label={ariaLabel} className={classes}>
      {children}
    </a>
  ) : (
    <button ref={ref} type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}

export default MagneticButton;
