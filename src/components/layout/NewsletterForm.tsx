"use client";

import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Front-end only: validates the address, then swaps in a thank-you line. */
export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("That email doesn’t look right. Try again?");
      return;
    }
    setError(null);
    setDone(true);
  };

  if (done) {
    return (
      <p role="status" className="mt-5 flex items-center gap-3 font-semibold text-mint">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-mint" />
        You’re in. The next letter lands at the start of the month.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Newsletter sign-up" className="mt-5 max-w-[400px]">
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "h-[52px] min-w-0 flex-1 rounded-full border-[1.5px] bg-transparent px-5 text-base text-white placeholder:text-night-text/70",
            error ? "border-tomato" : "border-night-line focus:border-white",
          )}
        />
        <button
          type="submit"
          className="h-[52px] shrink-0 cursor-pointer rounded-full bg-white px-[22px] font-semibold text-ink transition-[translate,scale] duration-250 ease-out-expo hover:-translate-y-0.5 active:scale-[0.97]"
        >
          Join
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2.5 pl-5 text-[15px] text-tomato">
          {error}
        </p>
      )}
    </form>
  );
}
