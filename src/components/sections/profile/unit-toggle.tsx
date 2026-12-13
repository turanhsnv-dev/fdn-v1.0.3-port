"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

import type { UnitSystem } from "./sheet";

interface UnitToggleProps {
  value: UnitSystem;
  onChange: (value: UnitSystem) => void;
  /** Accessible name of the group, e.g. "Ölçü vahidi". */
  label: string;
  options: Record<UnitSystem, string>;
}

const SYSTEMS: readonly UnitSystem[] = ["metric", "imperial"];

/** Segmented `sm / in` switch: native radios under a sliding ink thumb. */
export function UnitToggle({ value, onChange, label, options }: UnitToggleProps) {
  const name = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative grid shrink-0 grid-cols-2 rounded-full border border-rule-strong p-0.5"
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-fg transition-transform duration-350 ease-turn motion-reduce:transition-none",
          value === "imperial" && "translate-x-full",
        )}
      />
      {SYSTEMS.map((system) => (
        <label
          key={system}
          className="relative grid h-10 min-w-14 cursor-pointer place-items-center rounded-full px-3.5 outline-offset-3 outline-dot has-focus-visible:outline-2"
        >
          <input
            type="radio"
            name={name}
            value={system}
            checked={value === system}
            onChange={() => onChange(system)}
            className="sr-only"
          />
          <span
            className={cn(
              "font-mono text-[0.8125rem] leading-none transition-colors duration-350 ease-turn",
              value === system ? "text-page" : "text-soft",
            )}
          >
            {options[system]}
          </span>
        </label>
      ))}
    </div>
  );
}
