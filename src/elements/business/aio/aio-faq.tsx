import JsonLd from "@/components/common/json-ld";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AioSectionHead from "@/elements/business/aio/aio-section-head";
import { AioFaqProps } from "@/interfaces/aio-interfaces";

export default function AioFaq({ eyebrow, title, items }: AioFaqProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="border-t border-aio-line py-28 md:py-36">
      <JsonLd data={faqSchema} />
      <div className="layout-standard grid max-w-[1240px] gap-12 lg:grid-cols-[1fr_1.6fr]">
        <AioSectionHead eyebrow={eyebrow} title={title} />
        <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-aio-line">
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`} className="border-aio-line">
              <AccordionTrigger className="gap-4 py-6 text-base font-medium text-aio-ink hover:no-underline [&>svg]:text-aio-muted">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[15px] leading-relaxed text-aio-text">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
