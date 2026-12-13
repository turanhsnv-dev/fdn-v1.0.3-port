import type { BriefContent, BriefFieldId } from "@/content/contact";

import type { Resolved } from "./localize";

/** Brief copy already resolved to the active language. */
export type BriefCopy = Resolved<BriefContent>;

export type BriefValues = Record<BriefFieldId, string>;

export type BriefChannel = "whatsapp" | "email";

export const EMPTY_BRIEF: BriefValues = {
  name: "",
  company: "",
  contact: "",
  projectType: "",
  dates: "",
  location: "",
  usage: "",
  budget: "",
  message: "",
};

/** Order of the one-line facts in the composed message (the message itself goes last). */
const SUMMARY_FIELDS = [
  "name",
  "company",
  "contact",
  "projectType",
  "dates",
  "location",
  "usage",
  "budget",
] as const satisfies readonly BriefFieldId[];

export const missingRequired = (
  values: BriefValues,
  copy: BriefCopy,
): BriefFieldId[] =>
  (Object.keys(copy.fields) as BriefFieldId[]).filter(
    (id) => copy.fields[id].required && values[id].trim() === "",
  );

/** Plain-text brief: a greeting, "Label: value" lines for what was filled in, then the message. */
export function composeBrief(values: BriefValues, copy: BriefCopy): string {
  const facts = SUMMARY_FIELDS.flatMap((id) => {
    const value =
      id === "projectType"
        ? copy.projectTypes.find((type) => type.id === values.projectType)?.label
        : values[id].trim();
    return value ? [`${copy.fields[id].label}: ${value}`] : [];
  });

  return [
    copy.message.greeting,
    facts.join("\n"),
    `${copy.fields.message.label}:\n${values.message.trim()}`,
  ].join("\n\n");
}

export function briefSubject(values: BriefValues, copy: BriefCopy): string {
  const sender = values.company.trim() || values.name.trim();
  return `${copy.message.subject} — ${sender}`;
}
