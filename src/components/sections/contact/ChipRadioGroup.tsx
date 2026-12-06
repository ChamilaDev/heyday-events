"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { Chip } from "@/components/ui/Chip";

type ChipRadioGroupProps = {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

/**
 * Single-select chip group with radio semantics: one tab stop, arrow keys move and select,
 * Home/End jump to the ends (WAI-ARIA radio group pattern).
 */
export function ChipRadioGroup({ label, options, value, onChange }: ChipRadioGroupProps) {
  const labelId = useId();
  const groupRef = useRef<HTMLDivElement>(null);

  const select = (index: number) => {
    const next = options[(index + options.length) % options.length];
    onChange(next);
    const buttons = groupRef.current?.querySelectorAll<HTMLButtonElement>("[role=radio]");
    buttons?.[(index + options.length) % options.length]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: options.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <div>
      <p id={labelId} className="mb-3.5 text-[13px] font-semibold tracking-[0.12em] uppercase">
        {label}
      </p>
      <div ref={groupRef} role="radiogroup" aria-labelledby={labelId} className="flex flex-wrap gap-2.5">
        {options.map((option, i) => {
          const checked = option === value;
          return (
            <Chip
              key={option}
              role="radio"
              aria-checked={checked}
              aria-pressed={undefined}
              tabIndex={checked ? 0 : -1}
              active={checked}
              onClick={() => onChange(option)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {option}
            </Chip>
          );
        })}
      </div>
    </div>
  );
}
