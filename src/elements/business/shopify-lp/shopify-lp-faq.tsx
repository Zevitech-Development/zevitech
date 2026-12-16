import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ShopifyLpSectionHeading from "@/elements/business/shopify-lp/shopify-lp-section-heading";
import { ShopifyLpFaqProps } from "@/interfaces/shopify-lp-interfaces";

export default function ShopifyLpFaq({
  eyebrow,
  title,
  titleAccent,
  description,
  items,
}: ShopifyLpFaqProps) {
  return (
    <section id="faq" className="scroll-mt-24 bg-white">
      <div className="layout-standard grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <ShopifyLpSectionHeading
          eyebrow={eyebrow}
          title={title}
          titleAccent={titleAccent}
          description={description}
          layout="stack"
          className="lg:sticky lg:top-32 lg:self-start"
        />
        <Accordion
          type="single"
          collapsible
          defaultValue={items[0]?.id}
          className="border-t border-shop-line"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border-shop-line"
            >
              <AccordionTrigger className="py-5 text-left text-[17px] font-semibold text-shop-ink hover:no-underline md:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] text-shop-text md:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
