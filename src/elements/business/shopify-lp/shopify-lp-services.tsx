import Image, { StaticImageData } from "next/image";

import { ArrowRight, Check } from "lucide-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { SHOPIFY_LP_ICONS } from "@/elements/business/shopify-lp/shopify-lp-icons";
import {
  ShopifyLpService,
  ShopifyLpServicesProps,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Bento grid: one large tile for custom design (a real store screenshot that
 * scrolls on hover) and five smaller tiles with photos that zoom on hover,
 * with their labels laid over the photo. Pure CSS (group-hover), so it stays a server component.
 */

const SPANS: Record<ShopifyLpService["visual"], string> = {
  design: "md:col-span-2 lg:row-span-2",
  setup: "md:col-span-2",
  theme: "",
  migration: "",
  speed: "md:col-span-2",
  apps: "md:col-span-2",
};

// Staggered hover delays for chips; arbitrary properties avoid the
// tailwindcss-animate clash with the delay-* utilities.
const STAGGER = [
  "[transition-delay:0ms]",
  "[transition-delay:80ms]",
  "[transition-delay:160ms]",
  "[transition-delay:240ms]",
  "[transition-delay:320ms]",
];

function DesignSketch({ image, alt }: { image: StaticImageData; alt: string }) {
  return (
    <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl border border-shop-hairline bg-shop-paper">
      <div className="flex items-center gap-1.5 border-b border-shop-hairline bg-white px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-shop-line" />
        <span className="h-2 w-2 rounded-full bg-shop-line" />
        <span className="h-2 w-2 rounded-full bg-shop-line" />
      </div>
      <div className="relative h-[260px] md:h-[calc(100%-29px)] md:min-h-[300px]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-top transition-[object-position] duration-1200 ease-in-out group-hover:object-bottom group-hover:duration-16000 motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}

function TilePhoto({
  image,
  alt,
  wide,
  children,
}: {
  image: StaticImageData;
  alt: string;
  wide: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative mt-6 overflow-hidden rounded-2xl bg-shop-soft",
        wide ? "h-[220px]" : "h-[200px]",
      )}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes={
          wide
            ? "(min-width: 1024px) 600px, 100vw"
            : "(min-width: 1024px) 300px, 50vw"
        }
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
      />
      {children && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">
          {children}
        </div>
      )}
    </div>
  );
}

function Chip({
  label,
  index,
  tick,
}: {
  label: string;
  index: number;
  tick?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-shop-ink shadow-md transition-all duration-300 group-hover:-translate-y-0.5",
        STAGGER[index % STAGGER.length],
      )}
    >
      {tick && (
        <span
          className={cn(
            "flex h-4 w-4 items-center justify-center rounded-full bg-shop-line text-white transition-colors duration-300 group-hover:bg-shop-accent",
            STAGGER[index % STAGGER.length],
          )}
        >
          <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden />
        </span>
      )}
      {label}
    </span>
  );
}

export default function ShopifyLpServices({
  eyebrow,
  title,
  titleAccent,
  description,
  designImage,
  designImageAlt,
  migrationTarget,
  items,
}: ShopifyLpServicesProps) {
  return (
    <section className="bg-shop-soft text-shop-ink">
      <div className="layout-standard py-20 md:py-28">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = SHOPIFY_LP_ICONS[item.icon];
            return (
              <li
                key={item.visual}
                className={cn(
                  "group flex flex-col rounded-[24px] border border-shop-hairline bg-white p-6 animation-standard hover:border-shop-tint-line hover:shadow-lg",
                  SPANS[item.visual],
                )}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-shop-tint text-shop-accent animation-standard group-hover:bg-shop-accent group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[15px] text-shop-text">
                  {item.description}
                </p>

                {item.visual === "design" && (
                  <DesignSketch image={designImage} alt={designImageAlt} />
                )}
                {item.visual !== "design" && item.image && (
                  <TilePhoto
                    image={item.image}
                    alt={item.imageAlt ?? ""}
                    wide={SPANS[item.visual] !== ""}
                  >
                    {item.visual === "migration" && item.chips ? (
                      <>
                        {item.chips.map((chip, index) => (
                          <Chip key={chip} label={chip} index={index} />
                        ))}
                        <span className="flex items-center gap-1 rounded-full bg-shop-ink px-3 py-1.5 text-xs font-semibold text-white shadow-md animation-standard group-hover:bg-shop-accent">
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          {migrationTarget}
                        </span>
                      </>
                    ) : (
                      item.chips?.map((chip, index) => (
                        <Chip
                          key={chip}
                          label={chip}
                          index={index}
                          tick={item.visual === "setup"}
                        />
                      ))
                    )}
                  </TilePhoto>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
