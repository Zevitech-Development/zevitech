import { ShopifyLpFactsProps } from "@/interfaces/shopify-lp-interfaces";

export default function ShopifyLpFacts({ facts }: ShopifyLpFactsProps) {
  return (
    <section className="border-y border-shop-line-soft bg-shop-soft">
      <ul className="layout-standard grid grid-cols-2 gap-x-6 gap-y-3 py-5 text-sm font-medium text-shop-text md:flex md:justify-between">
        {facts.map((fact) => (
          <li key={fact} className="flex items-center gap-2.5">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-shop-accent"
              aria-hidden="true"
            />
            {fact}
          </li>
        ))}
      </ul>
    </section>
  );
}
