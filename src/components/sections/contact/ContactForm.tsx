"use client";

import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/content/site-content";
import { easeOutExpo, easePop } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Button } from "@/components/ui/Button";
import { Field, fieldInputClass } from "@/components/ui/Field";
import { StarMark } from "@/components/ui/StarMark";
import { ChipRadioGroup } from "./ChipRadioGroup";
import { Confetti } from "./Confetti";

const FAKE_SEND_MS = 900;
const { errors: msg } = contact;

/** "YYYY-MM" for the current month, compared as a string against the month input's value. */
const thisMonth = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const schema = z.object({
  eventType: z.string().refine((v) => contact.eventTypes.includes(v)),
  name: z.string().trim().min(2, msg.name),
  email: z.string().trim().pipe(z.email(msg.email)),
  company: z.string().trim().max(120),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}$/, msg.date)
    .refine((v) => v >= thisMonth(), msg.date),
  guests: z.string().trim().regex(/^[1-9]\d{0,5}$/, msg.guests),
  location: z.string().trim().max(120),
  budget: z.string().refine((v) => contact.budgets.includes(v)),
  message: z.string().max(2000, msg.message),
});

type Brief = z.infer<typeof schema>;

const defaults: Brief = {
  eventType: contact.defaults.eventType,
  name: "",
  email: "",
  company: "",
  date: "",
  guests: "",
  location: "",
  budget: contact.defaults.budget,
  message: "",
};

/**
 * Enquiry form (react-hook-form + zod). No backend: a valid submit waits 900ms, then the form swaps for a mint
 * success card with a popping star and a confetti burst. "Send another brief" resets everything.
 */
export function ContactForm() {
  const id = useId();
  const reduced = usePrefersReducedMotion();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const focusNameOnMount = useRef(false);
  const f = contact.fields;

  const {
    register,
    control,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<Brief>({ resolver: zodResolver(schema), defaultValues: defaults, mode: "onTouched" });

  const onSubmit = async (values: Brief) => {
    await new Promise((resolve) => setTimeout(resolve, FAKE_SEND_MS));
    setSentTo(values.name.split(/\s+/)[0] ?? "");
  };

  const sendAnother = () => {
    reset(defaults);
    focusNameOnMount.current = true;
    setSentTo(null);
  };

  // Focus follows the swap so keyboard and screen-reader users land on the new content. With
  // AnimatePresence mode="wait" the new content mounts only after the old one has exited, so focus
  // from callback refs (which run on mount), not from an effect.
  const focusOnMount = useCallback((el: HTMLElement | null) => el?.focus(), []);
  const formRef = useCallback(
    (el: HTMLFormElement | null) => {
      if (!el || !focusNameOnMount.current) return;
      focusNameOnMount.current = false;
      setFocus("name");
    },
    [setFocus],
  );

  const fieldId = (name: keyof Brief) => `${id}-${name}`;
  const a11y = (name: keyof Brief) => ({
    id: fieldId(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${fieldId(name)}-error` : undefined,
  });

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sentTo === null ? (
        <motion.form
          key="form"
          ref={formRef}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Event enquiry"
          className="flex flex-col gap-10"
          exit={reduced ? undefined : { opacity: 0, y: -12, transition: { duration: 0.3, ease: easeOutExpo } }}
        >
          <Controller
            control={control}
            name="eventType"
            render={({ field }) => <ChipRadioGroup label={f.eventType} options={contact.eventTypes} value={field.value} onChange={field.onChange} />}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Field id={fieldId("name")} label={f.name.label} error={errors.name?.message}>
              <input {...register("name")} {...a11y("name")} autoComplete="name" placeholder={f.name.placeholder} className={fieldInputClass} />
            </Field>
            <Field id={fieldId("email")} label={f.email.label} error={errors.email?.message}>
              <input {...register("email")} {...a11y("email")} type="email" autoComplete="email" placeholder={f.email.placeholder} className={fieldInputClass} />
            </Field>
            <Field id={fieldId("company")} label={f.company.label} note={f.company.optional} error={errors.company?.message}>
              <input {...register("company")} {...a11y("company")} autoComplete="organization" placeholder={f.company.placeholder} className={fieldInputClass} />
            </Field>
            <Field id={fieldId("date")} label={f.date.label} error={errors.date?.message}>
              {/* Browsers without a month picker show a text box; the placeholder shows the format. */}
              <input {...register("date")} {...a11y("date")} type="month" placeholder="2027-06" className={fieldInputClass} />
            </Field>
            <Field id={fieldId("guests")} label={f.guests.label} error={errors.guests?.message}>
              <input {...register("guests")} {...a11y("guests")} inputMode="numeric" placeholder={f.guests.placeholder} className={fieldInputClass} />
            </Field>
            <Field id={fieldId("location")} label={f.location.label} note={f.location.optional} error={errors.location?.message}>
              <input {...register("location")} {...a11y("location")} placeholder={f.location.placeholder} className={fieldInputClass} />
            </Field>
          </div>

          <Controller
            control={control}
            name="budget"
            render={({ field }) => <ChipRadioGroup label={f.budget} options={contact.budgets} value={field.value} onChange={field.onChange} />}
          />

          <Field id={fieldId("message")} label={f.message.label} note={f.message.optional} error={errors.message?.message}>
            <textarea {...register("message")} {...a11y("message")} rows={4} placeholder={f.message.placeholder} className={fieldInputClass} />
          </Field>

          <div className="flex flex-wrap items-center gap-6">
            <Button type="submit" variant="tomato" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting ? contact.sending : contact.submit}
            </Button>
            <p className="text-[15px] text-ink-2">{contact.replyNote}</p>
          </div>
        </motion.form>
      ) : (
        <motion.div
          key="success"
          role="status"
          className="relative flex flex-col gap-[18px] overflow-hidden rounded-panel bg-mint p-8 text-ink md:p-12"
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease: easeOutExpo } }}
        >
          <div className="relative size-16">
            <motion.span
              className="block"
              initial={reduced ? false : { scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1, transition: { duration: 0.8, ease: easePop, delay: 0.15 } }}
            >
              <StarMark color="ink" size={64} />
            </motion.span>
            {!reduced && <Confetti className="top-1/2 left-1/2" />}
          </div>
          <h2 ref={focusOnMount} tabIndex={-1} className="text-md-display relative outline-none">
            {contact.success(sentTo)}
          </h2>
          <p className="relative text-lg">
            {contact.successLink.before}{" "}
            <Link href={contact.successLink.href} className="font-semibold underline decoration-2 underline-offset-4">
              {contact.successLink.link}
            </Link>
            {contact.successLink.after}
          </p>
          <Button variant="outline" onClick={sendAnother} className="relative self-start">
            {contact.reset}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
