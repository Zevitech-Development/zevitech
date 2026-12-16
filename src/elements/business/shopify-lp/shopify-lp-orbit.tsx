"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { SHOPIFY_LP_ICONS } from "@/elements/business/shopify-lp/shopify-lp-icons";
import {
  ShopifyLpOrbitProps,
  ShopifyLpOrbitTone,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * The subject and its orbit, drawn in an 860x561 box. On desktop the box sits
 * inside the hero's 1440px stage; on smaller screens it is scaled on its own.
 *
 * Each panel is cut into thin vertical strips placed on a cylinder, so the
 * cards bend around the ring. The back of every panel shows a client store,
 * so no card turns blank as the ring spins.
 */

const RADIUS = 339;
const MAX_STEP = 3.4;
const RAD = Math.PI / 180;

type PanelKind = "card" | "tile";
// [angle, arc, y, height, kind, index into features / tiles]
type PanelSpec = [number, number, number, number, PanelKind, number];

const PANELS: PanelSpec[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", 0],
  [-4.9, 29.2, 102, 74.5, "card", 1],
  [47.3, 38.9, 43.6, 74.1, "card", 2],
  [-41.5, 29.6, 86.4, 89.7, "tile", 0],
  [44.3, 29, 157.6, 75.6, "tile", 1],
  [-103.8, 24, -30, 92, "card", 3],
  [112.6, 20.8, -22, 90, "tile", 2],
  [-105.2, 21, 90.9, 73, "tile", 3],
  [-127.3, 16, 72.5, 78, "tile", 4],
  [115.5, 25, 120, 70, "card", 4],
  [150, 22, -30, 92, "card", 5],
  [178, 26, 70, 84, "tile", 5],
  [-150, 22, -25, 100, "tile", 6],
  [-175, 18, 150, 50, "tile", 7],
];

const TONES: Record<ShopifyLpOrbitTone, string> = {
  green: "from-shop-ic-green-from to-shop-ic-green-to",
  violet: "from-shop-ic-violet-from to-shop-ic-violet-to",
  orange: "from-shop-ic-orange-from to-shop-ic-orange-to",
  blue: "from-shop-ic-blue-from to-shop-ic-blue-to",
  pink: "from-shop-ic-pink-from to-shop-ic-pink-to",
  teal: "from-shop-ic-teal-from to-shop-ic-teal-to",
};

const GLASS =
  "bg-gradient-to-r from-shop-glass-from via-shop-glass-via to-shop-glass-to shadow-[inset_0_0_0_1px_white]";

const px = (value: number) => `${value.toFixed(2)}px`;

export default function ShopifyLpOrbit({
  label,
  subject,
  features,
  tiles,
}: ShopifyLpOrbitProps) {
  const renderPanel = (
    kind: PanelKind,
    index: number,
    width: number,
    height: number,
  ): ReactNode => {
    const box = { "--pw": px(width), "--ph": px(height) } as CSSProperties;
    const base =
      "relative h-[var(--ph)] w-[var(--pw)] overflow-hidden rounded-[14px]";

    if (kind === "card") {
      const feature = features[index % features.length];
      const Icon = SHOPIFY_LP_ICONS[feature.icon];
      return (
        <div style={box} className={cn(base, GLASS)}>
          <span
            className={cn(
              "absolute left-5 top-1/2 flex h-[27px] w-[27px] -translate-y-1/2 items-center justify-center rounded-lg bg-gradient-to-br text-white",
              TONES[feature.tone],
            )}
          >
            <Icon className="h-[13px] w-[13px]" strokeWidth={2.4} />
          </span>
          <span className="absolute left-[58px] top-1/2 -mt-[21px] whitespace-nowrap text-[19.5px] font-medium leading-5 tracking-[-0.025em] text-shop-ink">
            {feature.label}
          </span>
          <span className="absolute left-[58px] top-1/2 mt-[4px] whitespace-nowrap text-[10.4px] text-shop-quiet">
            {feature.hint}
          </span>
        </div>
      );
    }
    const tile = tiles[index % tiles.length];
    return (
      <div
        style={box}
        className={cn(
          base,
          "bg-shop-panel-back shadow-[inset_0_0_0_2px_white]",
        )}
      >
        <Image
          src={tile.image}
          alt=""
          fill
          sizes="240px"
          className="object-cover object-[50%_30%]"
        />
      </div>
    );
  };

  const strips = PANELS.flatMap(
    ([phi, arc, y, height, kind, index], panelIndex) => {
      const count = Math.ceil(arc / MAX_STEP);
      const step = arc / count;
      const width = RADIUS * arc * RAD;
      const slice = width / count;
      const chord = 2 * RADIUS * Math.sin((step * RAD) / 2) + 1.2;
      const depth = RADIUS * Math.cos((step * RAD) / 2);
      const content = renderPanel(kind, index, width, height);
      // Backs start halfway round the project list so a card's two sides differ.
      const backContent = renderPanel(
        "tile",
        panelIndex + Math.floor(tiles.length / 2),
        width,
        height,
      );

      return Array.from({ length: count }, (_, i) => {
        const angle = phi - arc / 2 + step * (i + 0.5);
        const place = `rotateY(${angle.toFixed(3)}deg) translateZ(${px(depth)})`;
        const vars = {
          "--sw": px(chord),
          "--sh": px(height),
          "--sl": px(-chord / 2),
          "--st": px(y - height / 2),
          "--front": place,
          "--back": `${place} rotateY(180deg)`,
          "--ox": px(-(i * slice) - (chord - slice) / 2),
          "--bx": px(-((count - 1 - i) * slice) - (chord - slice) / 2),
        } as CSSProperties;
        const strip =
          "absolute left-[var(--sl)] top-[var(--st)] h-[var(--sh)] w-[var(--sw)] [backface-visibility:hidden]";

        return (
          <div key={`${panelIndex}-${i}`} style={vars} className="contents">
            <div
              className={cn(strip, "overflow-hidden [transform:var(--front)]")}
            >
              <div className="absolute left-[var(--ox)] top-0">{content}</div>
            </div>
            <div
              className={cn(strip, "overflow-hidden [transform:var(--back)]")}
            >
              <div className="absolute left-[var(--bx)] top-0">
                {backContent}
              </div>
            </div>
          </div>
        );
      });
    },
  );

  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 [perspective-origin:607px_380px] [perspective:1980px]"
    >
      <div className="absolute inset-0 [transform-style:preserve-3d]">
        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.96, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-[178px] top-[62px] w-[480px]"
        >
          <Image
            src={subject}
            alt=""
            priority
            sizes="(min-width: 1024px) 480px, 280px"
            className="h-auto w-full grayscale"
          />
        </motion.div>

        <motion.div
          initial={{ y: 60, scale: 0.72 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute left-[429px] top-[322px] h-0 w-0 [transform-style:preserve-3d]"
        >
          <div className="absolute left-0 top-0 [transform-style:preserve-3d] [transform:rotateX(15.7deg)_rotateZ(-2.8deg)]">
            <div className="absolute -left-[342px] -top-[342px] h-[684px] w-[684px] rounded-full border border-shop-hairline [clip-path:inset(0_0_50%_0)] [transform:translateY(-52px)_rotateX(90deg)]" />
            <div className="absolute left-0 top-0 animate-shop-orbit [transform-style:preserve-3d] motion-reduce:animate-none">
              {strips}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
