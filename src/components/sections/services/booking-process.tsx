import { FadeIn, MaskText, RuleDraw } from "@/components/motion";
import { Slate } from "@/components/primitives";
import type { ServicesContent } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

interface BookingProcessProps {
  process: ServicesContent["process"];
  lang: Locale;
  className?: string;
}

/**
 * "How booking works": a hairline timeline — horizontal from tablet up, a
 * vertical numbered list on phones. The last node is the dot: the shoot.
 */
export function BookingProcess({
  process,
  lang,
  className,
}: BookingProcessProps) {
  const { steps } = process;

  return (
    <div className={className}>
      <div className="grid-editorial items-baseline gap-y-3">
        <MaskText
          as="h3"
          text={process.title[lang]}
          className="col-span-4 font-display text-h2 md:col-span-8"
        />
        <Slate as="p" className="col-span-4 md:col-start-9">
          {pad2(1)}—{pad2(steps.length)} · {process.span[lang]}
        </Slate>
      </div>

      <div className="relative mt-10 md:mt-16">
        <RuleDraw className="absolute inset-x-0 top-0 hidden md:block" />
        <ol className="md:grid md:grid-cols-4 md:gap-x-6">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <FadeIn
                as="li"
                key={step.id}
                delay={index * 0.08}
                className="relative pb-10 pl-10 last:pb-0 md:pt-9 md:pr-4 md:pb-0 md:pl-0"
              >
                {!isLast ? (
                  <span
                    aria-hidden
                    className="absolute top-3 -bottom-1 left-[3px] w-px bg-rule md:hidden"
                  />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 left-0 size-[7px] rounded-full md:-top-[3px]",
                    isLast ? "bg-dot" : "border border-rule-strong bg-page",
                  )}
                />
                <Slate as="p">{pad2(index + 1)}</Slate>
                <h4 className="mt-2 font-display text-lede text-balance md:mt-3">
                  {step.title[lang]}
                </h4>
                <p className="mt-2 max-w-[32ch] text-[0.9375rem] leading-normal text-soft">
                  {step.description[lang]}
                </p>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
