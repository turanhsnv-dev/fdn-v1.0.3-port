import { Slate } from "@/components/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Service } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ServiceAccordionProps {
  items: readonly Service[];
  lang: Locale;
  className?: string;
}

/** Phones: the same index as an accordion — hairlines and serif titles, no boxes. */
export function ServiceAccordion({ items, lang, className }: ServiceAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={items[0]?.id}
      className={cn("service-accordion border-t border-rule", className)}
    >
      {items.map((item, index) => (
        <AccordionItem key={item.id} value={item.id} className="border-b border-rule">
          <AccordionTrigger className="min-h-16 items-baseline justify-start gap-3 rounded-none border-0 py-5 text-base font-normal hover:no-underline after:hidden focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dot focus-visible:outline-solid [&_svg]:hidden!">
            <Slate className="w-7 shrink-0">{pad2(index + 1)}</Slate>
            <span className="flex-1 font-display text-[1.375rem] leading-[1.15] tracking-[-0.01em] text-fg">
              {item.title[lang]}
            </span>
            {/* Plus that folds into a minus when the row is open. */}
            <span
              aria-hidden
              className="relative mr-1 size-3.5 shrink-0 self-center before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-fg after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-fg after:transition-transform after:duration-350 after:ease-editorial group-aria-expanded/accordion-trigger:after:rotate-90"
            />
          </AccordionTrigger>
          <AccordionContent className="pr-8 pb-6 pl-10">
            <p className="text-[0.9375rem] leading-relaxed text-soft">
              {item.description[lang]}
            </p>
            <Slate as="p" className="mt-3">
              {item.format[lang]}
            </Slate>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
