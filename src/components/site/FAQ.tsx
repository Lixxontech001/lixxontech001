import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/content/site";

const FAQ = () => (
  <section id="faq" className="section-anchor border-b border-border py-20 sm:py-24">
    <div className="container grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
      <div>
        <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Frequently asked</div>
        <h2 className="max-w-md font-display text-3xl font-semibold leading-tight sm:text-4xl">Useful details before we begin.</h2>
      </div>
      <Accordion type="single" collapsible className="w-full border-t border-border">
        {faqs.map((item, index) => (
          <AccordionItem key={item.q} value={`question-${index}`} className="border-border">
            <AccordionTrigger className="py-5 text-left font-display text-base font-medium hover:no-underline sm:text-lg">{item.q}</AccordionTrigger>
            <AccordionContent className="max-w-2xl pb-5 text-sm leading-6 text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
