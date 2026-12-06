import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Underline input (DESIGN.md): no box, 2px ink bottom border that turns tomato on focus or error. */
export const fieldInputClass = cn(
  "block h-[60px] w-full rounded-none border-0 border-b-2 border-ink bg-transparent pl-0.5 text-[17px] text-ink outline-none",
  "placeholder:text-ink-3 focus:border-tomato focus-visible:outline-none",
  "aria-[invalid=true]:border-tomato",
  "[&:is(textarea)]:h-auto [&:is(textarea)]:resize-y [&:is(textarea)]:pt-3.5",
);

type FieldProps = {
  id: string;
  label: string;
  /** Muted note after the label, e.g. "(optional)". */
  note?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Label (uppercase kicker) + control + inline error. The control must use `id`, and should set
 * aria-invalid and aria-describedby={`${id}-error`} when `error` is present.
 */
export function Field({ id, label, note, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-[13px] font-semibold tracking-[0.12em] uppercase">
        {label}
        {note && <span className="ml-1.5 font-normal tracking-normal text-ink-2 normal-case">{note}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-[15px] font-medium text-ink">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-tomato" />
          {error}
        </p>
      )}
    </div>
  );
}
