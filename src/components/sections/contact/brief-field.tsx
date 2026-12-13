import type { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/** Shared look of every control in the brief: 2px radius, a hairline that turns to ink on focus. */
export const controlClass =
  "rounded-[2px] border-rule-strong bg-transparent px-3.5 text-base text-fg placeholder:text-soft/80 focus-visible:border-fg focus-visible:ring-1 focus-visible:ring-fg aria-invalid:border-dot aria-invalid:ring-1 aria-invalid:ring-dot md:text-base";

interface FieldCopy {
  label: string;
  hint?: string;
  placeholder?: string;
  required?: boolean;
}

interface BriefFieldProps {
  /** id of the control this field labels. */
  id: string;
  copy: FieldCopy;
  /** Error text; when set, the control must point at `errorId(id)`. */
  error?: string;
  className?: string;
  children: ReactNode;
}

export const errorId = (id: string) => `${id}-error`;

/** Label above, control, then the error line. Required fields carry the dot. */
export function BriefField({ id, copy, error, className, children }: BriefFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="gap-2 text-sm leading-tight font-medium text-fg">
        {copy.label}
        {copy.required ? (
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-dot" />
        ) : null}
        {copy.hint ? <span className="font-normal text-soft">· {copy.hint}</span> : null}
      </Label>
      {children}
      {error ? (
        <p id={errorId(id)} className="text-sm leading-tight text-dot">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface TextFieldProps extends Omit<BriefFieldProps, "children"> {
  name: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Renders a textarea instead of a one-line input. */
  multiline?: boolean;
  autoComplete?: ComponentProps<"input">["autoComplete"];
  inputMode?: ComponentProps<"input">["inputMode"];
}

/** A labelled one-line input or textarea wired for the brief's validation. */
export function TextField({
  id,
  copy,
  error,
  className,
  name,
  value,
  onValueChange,
  multiline = false,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  const control = {
    id,
    name,
    value,
    placeholder: copy.placeholder,
    required: copy.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId(id) : undefined,
  };

  return (
    <BriefField id={id} copy={copy} error={error} className={className}>
      {multiline ? (
        <Textarea
          {...control}
          rows={4}
          onChange={(event) => onValueChange(event.target.value)}
          className={cn(controlClass, "min-h-28 resize-none py-3 leading-normal")}
        />
      ) : (
        <Input
          {...control}
          type="text"
          autoComplete={autoComplete}
          inputMode={inputMode}
          onChange={(event) => onValueChange(event.target.value)}
          className={cn(controlClass, "h-12")}
        />
      )}
    </BriefField>
  );
}
