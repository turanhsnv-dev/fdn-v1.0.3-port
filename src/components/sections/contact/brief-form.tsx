"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";

import { PillButton } from "@/components/primitives";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { BriefFieldId } from "@/content/contact";
import type { Locale } from "@/i18n/config";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

import {
  briefSubject,
  composeBrief,
  missingRequired,
  type BriefChannel,
  type BriefCopy,
  type BriefValues,
} from "./brief";
import { BriefField, TextField, controlClass } from "./brief-field";

interface BriefFormProps {
  lang: Locale;
  copy: BriefCopy;
  values: BriefValues;
  onValueChange: (id: BriefFieldId, value: string) => void;
  /** Intro shown above the fields, inside the scroll area. */
  children?: ReactNode;
}

/**
 * The brief itself. There is no backend: a valid form is turned into a plain
 * message and handed to WhatsApp or the visitor's mail app.
 */
export function BriefForm({
  lang,
  copy,
  values,
  onValueChange,
  children,
}: BriefFormProps) {
  const formId = useId();
  const [invalid, setInvalid] = useState<readonly BriefFieldId[]>([]);
  const [sentVia, setSentVia] = useState<BriefChannel | null>(null);

  const controlId = (id: BriefFieldId) => `${formId}-${id}`;

  const change = (id: BriefFieldId, value: string) => {
    onValueChange(id, value);
    setInvalid((current) => current.filter((item) => item !== id));
  };

  const bind = (id: BriefFieldId) => ({
    id: controlId(id),
    name: id,
    copy: copy.fields[id],
    value: values[id],
    error: invalid.includes(id) ? copy.errorRequired : undefined,
    onValueChange: (value: string) => change(id, value),
  });

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const missing = missingRequired(values, copy);
    setInvalid(missing);
    if (missing.length > 0) {
      const first = event.currentTarget.elements.namedItem(missing[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }

    // Enter in a field submits with the first button, i.e. WhatsApp.
    const { submitter } = event.nativeEvent as SubmitEvent;
    const channel: BriefChannel =
      submitter instanceof HTMLButtonElement && submitter.value === "email"
        ? "email"
        : "whatsapp";
    const message = composeBrief(values, copy);

    if (channel === "whatsapp") {
      window.open(whatsappHref(lang, message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoHref(briefSubject(values, copy), message);
    }
    setSentVia(channel);
  };

  return (
    <form
      noValidate
      onSubmit={send}
      data-lenis-prevent
      className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
    >
      <div className="grid gap-x-4 gap-y-6 px-5 pb-8 sm:grid-cols-2 md:px-10">
        <div className="space-y-4 sm:col-span-2">
          {children}
          <p className="flex items-center gap-2 text-sm text-soft">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-dot" />
            {copy.requiredLegend}
          </p>
        </div>

        <TextField {...bind("name")} autoComplete="name" />
        <TextField {...bind("company")} autoComplete="organization" />
        <TextField {...bind("contact")} autoComplete="email" inputMode="email" />

        <BriefField id={controlId("projectType")} copy={copy.fields.projectType}>
          <Select
            value={values.projectType}
            onValueChange={(value) => change("projectType", value)}
          >
            <SelectTrigger
              id={controlId("projectType")}
              className={cn(
                controlClass,
                "w-full pr-3 data-placeholder:text-soft/80 data-[size=default]:h-12",
              )}
            >
              <SelectValue placeholder={copy.fields.projectType.placeholder} />
            </SelectTrigger>
            <SelectContent
              position="popper"
              sideOffset={6}
              data-surface="bone"
              data-lenis-prevent
              className="w-(--radix-select-trigger-width) rounded-[2px] border border-rule-strong shadow-none ring-0"
            >
              {copy.projectTypes.map((type) => (
                <SelectItem
                  key={type.id}
                  value={type.id}
                  className="min-h-11 rounded-none py-2 pr-9 pl-3.5 text-base text-fg focus:bg-vellum focus:text-ink"
                >
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </BriefField>

        <TextField {...bind("dates")} />
        <TextField {...bind("location")} />
        <TextField {...bind("usage")} className="sm:col-span-2" />
        <TextField {...bind("budget")} className="sm:col-span-2" />
        <TextField {...bind("message")} multiline className="sm:col-span-2" />
      </div>

      <div className="mt-auto border-t border-rule bg-page px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:sticky md:bottom-0 md:px-10 md:py-6">
        <p role="status" className={cn("text-sm leading-snug text-fg", sentVia && "mb-4")}>
          {sentVia ? copy.sent[sentVia] : null}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PillButton type="submit" name="channel" value="whatsapp" arrow className="sm:flex-1">
            {copy.submit.whatsapp}
          </PillButton>
          <PillButton
            type="submit"
            name="channel"
            value="email"
            variant="outline"
            className="sm:flex-1"
          >
            {copy.submit.email}
          </PillButton>
        </div>
      </div>
    </form>
  );
}
