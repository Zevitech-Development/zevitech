import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { ShopifyLpPortfolioProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

// Bento layout for the extra stores: two wide cards, then three narrow ones.
const MORE_SPANS = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

function BrowserDots() {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-shop-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-shop-line" />
      <span className="h-2.5 w-2.5 rounded-full bg-shop-line" />
    </span>
  );
}

export default function ShopifyLpPortfolio({
  eyebrow,
  title,
  titleAccent,
  description,
  builtLabel,
  ctaLabel,
  items,
  moreTitle,
  more,
}: ShopifyLpPortfolioProps) {
  return (
    <section id="work" className="scroll-mt-16 bg-white text-shop-ink">
      <div className="layout-standard py-20 md:py-28">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          className="mb-12 md:mb-16"
        />

        {/* Featured case studies */}
        <div className="flex flex-col gap-8 md:gap-10">
          {items.map((item, index) => (
            <article
              key={item.name}
              className="group grid items-center gap-8 rounded-[28px] bg-shop-paper p-4 ring-1 ring-shop-line-soft md:p-6 lg:grid-cols-[1.45fr_1fr] lg:gap-12 lg:p-8"
            >
              <div className={cn("min-w-0", index % 2 === 1 && "lg:order-2")}>
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-shop-line-soft animation-standard group-hover:-translate-y-1">
                  <div className="flex items-center gap-4 border-b border-shop-line-soft px-4 py-3">
                    <BrowserDots />
                    <span className="mx-auto max-w-[60%] truncate rounded-full bg-shop-soft px-4 py-1 text-[12px] text-shop-muted">
                      {item.name}
                    </span>
                    <span className="w-[46px]" aria-hidden="true" />
                  </div>
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={item.image}
                      alt={`${item.name} Shopify store homepage`}
                      fill
                      sizes="(min-width: 1024px) 720px, 100vw"
                      className="object-cover object-top transition-[object-position] duration-1200 ease-in-out group-hover:object-bottom group-hover:duration-20000 motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col px-2 pb-4 lg:px-0 lg:pb-0">
                <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-shop-accent">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-shop-accent"
                    aria-hidden="true"
                  />
                  {item.category}
                </p>
                <h3 className="mt-3 text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[40px]">
                  {item.name}
                </h3>
                <p className="mt-4 text-[16.5px] leading-relaxed text-shop-text">
                  {item.description}
                </p>
                <p className="mt-7 text-[13px] font-semibold text-shop-ink">
                  {builtLabel}
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-2.5">
                  {item.built.map((tag) => (
                    <li
                      key={tag}
                      className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[14px] text-shop-text ring-1 ring-shop-line-soft"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-shop-tint text-shop-accent">
                        <Check
                          className="h-3 w-3"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      </span>
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  href="#quote"
                  className="group/cta mt-8 inline-flex h-12 w-fit items-center gap-2.5 rounded-full bg-shop-ink px-6 text-[15px] font-medium text-white animation-standard hover:bg-shop-accent"
                >
                  {ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 animation-standard group-hover/cta:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* More stores */}
        <div className="mt-16 md:mt-20">
          <h3 className="text-[24px] font-semibold tracking-[-0.03em] md:text-[28px]">
            {moreTitle}
          </h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {more.map((store, index) => (
              <li
                key={store.name}
                className={cn("group", MORE_SPANS[index % MORE_SPANS.length])}
              >
                <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-shop-line-soft animation-standard group-hover:-translate-y-1 group-hover:shadow-xl">
                  <div className="flex items-center border-b border-shop-line-soft px-3.5 py-2.5">
                    <BrowserDots />
                  </div>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={store.image}
                      alt={`${store.name} Shopify store homepage`}
                      fill
                      sizes="(min-width: 1024px) 600px, (min-width: 480px) 50vw, 100vw"
                      className={cn(
                        "object-cover object-top",
                        store.fullPage
                          ? "transition-[object-position] duration-1200 ease-in-out group-hover:object-bottom group-hover:duration-16000 motion-reduce:transition-none"
                          : "animation-standard group-hover:scale-105",
                      )}
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                  <p className="font-semibold tracking-[-0.01em]">
                    {store.name}
                  </p>
                  <p className="text-[13.5px] text-shop-muted">{store.niche}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
