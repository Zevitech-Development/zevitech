import Image from "next/image";

import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import {
  ShopifyLpReview,
  ShopifyLpReviewsProps,
} from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * Three columns of review cards that drift upward at different speeds and fade
 * out at the top and bottom. Each column renders its list twice and moves by
 * -50%, so the loop is seamless. Hovering a column pauses it; reduced motion
 * stops it. Desktop shows three columns, tablet two, mobile one.
 */

// One layout per breakpoint, so every review shows whatever the column count.
const LAYOUTS = [
  {
    id: "mobile",
    visibility: "flex md:hidden",
    speeds: ["[animation-duration:90s]"],
  },
  {
    id: "tablet",
    visibility: "hidden md:flex lg:hidden",
    speeds: ["[animation-duration:60s]", "[animation-duration:72s]"],
  },
  {
    id: "desktop",
    visibility: "hidden lg:flex",
    speeds: [
      "[animation-duration:42s]",
      "[animation-duration:52s]",
      "[animation-duration:46s]",
    ],
  },
];

function ReviewCard({
  review,
  clientLabel,
}: {
  review: ShopifyLpReview;
  clientLabel: string;
}) {
  return (
    <figure className="rounded-3xl border border-shop-hairline bg-white p-8 shadow-md md:p-10">
      <blockquote className="text-[15px] leading-relaxed text-shop-ink md:text-base">
        {review.quote}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Image
          src={review.avatar}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />
        <span className="flex flex-col">
          <span className="font-medium leading-5 tracking-tight text-shop-ink">
            {review.name}
          </span>
          <span className="text-sm leading-5 tracking-tight text-shop-muted">
            {review.store ?? clientLabel}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function ShopifyLpReviews({
  eyebrow,
  title,
  titleAccent,
  description,
  clientLabel,
  items,
}: ShopifyLpReviewsProps) {
  return (
    <section className="overflow-hidden bg-white text-shop-ink">
      <div className="layout-standard py-20 md:py-24">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          layout="center"
        />

        {/* Screen readers get one plain list instead of the moving duplicates. */}
        <ul className="sr-only">
          {items.map((review) => (
            <li key={review.name}>
              {review.quote} — {review.name}, {review.store ?? clientLabel}
            </li>
          ))}
        </ul>

        {LAYOUTS.map((layout) => (
          <div
            key={layout.id}
            aria-hidden
            className={cn(
              "mt-10 max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]",
              layout.visibility,
            )}
          >
            {layout.speeds.map((speed, column) => (
              <div key={speed} className="w-full max-w-[340px]">
                <div
                  className={cn(
                    "flex animate-shop-column flex-col hover:[animation-play-state:paused] motion-reduce:animate-none",
                    speed,
                  )}
                >
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex flex-col gap-6 pb-6">
                      {items
                        .filter(
                          (_, index) => index % layout.speeds.length === column,
                        )
                        .map((review) => (
                          <ReviewCard
                            key={review.name}
                            review={review}
                            clientLabel={clientLabel}
                          />
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
