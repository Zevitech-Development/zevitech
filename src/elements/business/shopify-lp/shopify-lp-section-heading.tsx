import { ShopifyLpSectionHeadingProps } from "@/interfaces/shopify-lp-interfaces";
import { cn } from "@/lib/utils";

/*
 * The one heading style for every section on the Shopify landing page:
 * a small pill, a semibold title with a light italic accent, and a muted
 * description. Layouts:
 *  - split:  title on the left, description bottom-right (desktop)
 *  - stack:  pill, title and description in one column
 *  - center: like stack, centred
 * "onAccent" is for sections on the blue background.
 */

export default function ShopifyLpSectionHeading({
  eyebrow,
  title,
  titleAccent,
  description,
  layout = "split",
  onAccent = false,
  aside,
  className,
}: ShopifyLpSectionHeadingProps) {
  const centered = layout === "center";

  const descriptionNode = description && (
    <p
      className={cn(
        "text-[17px] leading-relaxed",
        onAccent ? "text-shop-tint" : "text-shop-muted",
        layout === "split" ? "max-w-[340px]" : "mt-5 max-w-[560px]",
        centered && "mx-auto",
      )}
    >
      {description}
    </p>
  );

  return (
    <div
      className={cn(
        layout === "split" &&
          "flex flex-col justify-between gap-5 md:flex-row md:items-end",
        layout !== "split" &&
          aside &&
          "flex flex-col justify-between gap-8 lg:flex-row lg:items-end",
        centered && "text-center",
        className,
      )}
    >
      <div className={cn(centered && "mx-auto max-w-[760px]")}>
        <p
          className={cn(
            "inline-flex rounded-full px-3.5 py-1.5 text-[13px] font-medium ring-1",
            onAccent
              ? "bg-transparent text-white ring-shop-tint"
              : "bg-shop-paper text-shop-text ring-shop-line-soft",
          )}
        >
          {eyebrow}
        </p>
        <h2
          className={cn(
            "mt-5 text-[40px] leading-[1] tracking-[-0.05em] md:text-[64px]",
            onAccent ? "text-white" : "text-shop-ink",
          )}
        >
          <span className="font-semibold">{title}</span>
          {titleAccent && (
            <>
              {" "}
              <span
                className={cn(
                  "font-light italic",
                  onAccent ? "text-shop-tint" : "text-shop-accent",
                )}
              >
                {titleAccent}
              </span>
            </>
          )}
        </h2>
        {layout !== "split" && descriptionNode}
      </div>
      {layout === "split" && descriptionNode}
      {aside}
    </div>
  );
}
