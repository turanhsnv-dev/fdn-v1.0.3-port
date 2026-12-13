"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { PillButton } from "@/components/primitives";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { BriefFieldId } from "@/content/contact";
import type { Locale } from "@/i18n/config";
import { parseEmphasis } from "@/lib/emphasis";

import { EMPTY_BRIEF, type BriefCopy, type BriefValues } from "./brief";
import { BriefForm } from "./brief-form";
import { Magnetic } from "./magnetic";

interface BriefSheetProps {
  lang: Locale;
  copy: BriefCopy;
  closeLabel: string;
}

/**
 * The "Brif göndər" pill and the sheet it opens: a bottom sheet on phones, a
 * right-hand panel from 768px up (position and motion are in contact.css).
 * The draft lives here, above the sheet, so closing it by accident loses nothing.
 */
export function BriefSheet({ lang, copy, closeLabel }: BriefSheetProps) {
  const [values, setValues] = useState<BriefValues>(EMPTY_BRIEF);

  const setValue = (id: BriefFieldId, value: string) =>
    setValues((current) => ({ ...current, [id]: value }));

  return (
    <Sheet>
      <Magnetic className="block md:inline-block">
        <SheetTrigger asChild>
          <PillButton arrow className="w-full md:w-auto">
            {copy.trigger}
          </PillButton>
        </SheetTrigger>
      </Magnetic>

      <SheetContent
        side="bottom"
        showCloseButton={false}
        data-surface="bone"
        className="brief-sheet gap-0 border-0 text-body text-fg shadow-none"
      >
        <header className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 md:px-10 md:pt-9 md:pb-4">
          <SheetTitle className="font-normal text-fg">
            {/* Sized on an inner span: the vendored title's own text-base would win otherwise. */}
            <span className="block font-display text-h2">
              {parseEmphasis(copy.title).map((token, index) => (
                <span key={`${token.text}-${index}`} className={token.em ? "italic" : undefined}>
                  {index > 0 ? " " : null}
                  {token.text}
                </span>
              ))}
            </span>
          </SheetTitle>
          <SheetClose className="-mt-1.5 -mr-2 inline-flex h-11 shrink-0 items-center gap-1.5 px-2 font-mono text-label uppercase text-fg transition-opacity duration-350 ease-editorial fine:hover:opacity-60">
            {closeLabel}
            <X aria-hidden strokeWidth={1.25} className="size-5" />
          </SheetClose>
        </header>

        <BriefForm lang={lang} copy={copy} values={values} onValueChange={setValue}>
          {/* Scrolls away with the fields, so small phones keep room for the form. */}
          <SheetDescription className="max-w-[46ch] text-[0.9375rem] leading-normal text-soft">
            {copy.description}
          </SheetDescription>
        </BriefForm>
      </SheetContent>
    </Sheet>
  );
}
