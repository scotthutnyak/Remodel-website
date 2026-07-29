"use client";

import { useActionState } from "react";
import { Field, inputClass } from "./field";
import { SubmitButton } from "./submit-button";
import { TurnstileWidget } from "./turnstile-widget";
import { submitForm, type SubmitFormState } from "@/lib/submissions/actions";

const initialState: SubmitFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction] = useActionState(submitForm, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-sm border border-brass/40 bg-brass/5 p-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-ink">Message sent!</h2>
        <p className="mt-2 text-ink/70">We&apos;ll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="type" value="contact" />
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <Field label="Full Name" htmlFor="name" required>
        <input id="name" name="name" required className={inputClass} />
      </Field>
      <Field label="Phone Number" htmlFor="phone" required>
        <input id="phone" name="phone" type="tel" required className={inputClass} />
      </Field>
      <Field label="Email Address" htmlFor="email" required>
        <input id="email" name="email" type="email" required className={inputClass} />
      </Field>
      <Field label="Message" htmlFor="description" required>
        <textarea id="description" name="description" rows={4} required className={inputClass} />
      </Field>

      <TurnstileWidget />

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <SubmitButton>Send Message</SubmitButton>
    </form>
  );
}
