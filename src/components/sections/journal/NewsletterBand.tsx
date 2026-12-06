"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { journalPage, newsletter } from "@/content/site-content";
import { easeOutExpo, popIn } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { StarMark } from "@/components/ui/StarMark";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Sunflower newsletter band with an underline email field. Front-end only: validates, then shows "You're in". */
export function NewsletterBand() {
  const id = useId();
  const reduced = usePrefersReducedMotion();
  const copy = journalPage.newsletterForm;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setError(copy.invalid);
    setError(undefined);
    setDone(true);
  };

  return (
    <section className="pb-24 md:pb-[120px]">
      <div className="wrap">
        <Reveal className="grid grid-cols-1 items-end gap-8 rounded-band bg-sun p-[clamp(32px,6vw,80px)] text-ink lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitHeadline as="h2" trigger="view" className="text-lg-display" text={[newsletter.heading, { text: newsletter.accent, accent: "serif" }]} />
            <p className="mt-4 max-w-[520px] text-lg">{newsletter.text}</p>
          </div>
          <div className="lg:col-span-5" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {done ? (
                <motion.div
                  key="done"
                  className="flex items-start gap-4"
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeOutExpo } }}
                >
                  <motion.span variants={reduced ? undefined : popIn} initial="hidden" animate="show" className="shrink-0">
                    <StarMark color="ink" size={44} />
                  </motion.span>
                  <div>
                    <p className="font-display text-[32px] leading-none font-extrabold tracking-[-0.03em]">{copy.success}</p>
                    <p className="mt-2">{copy.successText}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  aria-label="Journal newsletter"
                  className="flex flex-col gap-4"
                  exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
                >
                  <Field id={id} label={copy.label} error={error}>
                    <input
                      id={id}
                      type="email"
                      autoComplete="email"
                      placeholder={copy.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${id}-error` : undefined}
                      className={fieldInputClass}
                    />
                  </Field>
                  <Button type="submit" className="self-start">
                    {copy.submit}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
