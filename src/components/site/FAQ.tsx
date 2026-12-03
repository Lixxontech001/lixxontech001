import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/site";

const FAQ = () => (
  <section
    id="faq"
    className="section-anchor overflow-x-clip border-b border-white/[0.08] py-16 sm:py-24"
  >
    <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="mono-label mb-3 text-[#71717A]">FAQ</div>
        <h2 className="max-w-md text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
          Practical answers before we scope.
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-6 text-[#A1A1AA]">
          Direct answers on timelines, code ownership, milestone billing, and collaboration.
        </p>
      </div>

      <div className="lg:col-span-7">
        <Accordion type="single" collapsible className="w-full border-t border-white/[0.08]">
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`question-${index}`}
              className="border-b border-white/[0.08]"
            >
              <AccordionTrigger className="py-4 text-left text-[15px] font-medium tracking-[-0.01em] text-[#F4F4F5] transition-colors hover:text-[#60A5FA] hover:no-underline sm:py-5 sm:text-[17px]">
                <span className="flex items-baseline gap-3 pr-3 sm:gap-4 sm:pr-4">
                  <span className="mono-label shrink-0 text-[#71717A]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 pl-7 text-sm leading-6 text-[#A1A1AA] sm:pl-9">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQ;
