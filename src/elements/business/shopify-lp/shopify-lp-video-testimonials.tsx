"use client";

import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import ShopifyLpVideoPlayer from "@/elements/business/shopify-lp/shopify-lp-video-player";
import { ShopifyLpVideoTestimonialsProps } from "@/interfaces/shopify-lp-interfaces";

/*
 * Layout follows the reference at 1440px: the shared section heading, a 64px
 * gap, then 420x604 video cards 26px apart. Three cards fit on desktop;
 * more scroll as a carousel, and on smaller screens it swipes.
 */

export default function ShopifyLpVideoTestimonials({
  eyebrow,
  title,
  titleAccent,
  description,
  labels,
  items,
}: ShopifyLpVideoTestimonialsProps) {
  const videos = items.filter((item) => item.videoSrc);
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="overflow-hidden bg-white text-shop-ink">
      <div className="layout-standard py-20 md:py-28">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
        />

        <div ref={emblaRef} className="mt-12 md:mt-16">
          <ul className="-ml-[26px] flex touch-pan-y">
            {videos.map((item, index) => (
              <li
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-[85%] pl-[26px] sm:basis-1/2 lg:basis-1/3"
              >
                <ShopifyLpVideoPlayer
                  src={item.videoSrc}
                  poster={item.poster}
                  title={[item.name, item.company ?? item.role]
                    .filter(Boolean)
                    .join(", ")}
                  labels={labels}
                  isActive={activeIndex === index}
                  onPlay={() => setActiveIndex(index)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
