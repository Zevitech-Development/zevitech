import { ShopifyLpGuaranteesProps } from "@/interfaces/shopify-lp-interfaces";

export default function ShopifyLpGuarantees({
  items,
}: ShopifyLpGuaranteesProps) {
  return (
    <section className="border-y border-shop-line-soft bg-white">
      <div className="layout-standard grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.title}>
            <h3 className="mb-1 font-semibold text-shop-ink">{item.title}</h3>
            <p className="text-sm text-shop-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
