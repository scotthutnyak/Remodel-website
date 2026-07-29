"use client";

import { useActionState } from "react";
import { Field, inputClass } from "./field";
import { SubmitButton } from "./submit-button";
import { TurnstileWidget } from "./turnstile-widget";
import { submitForm, type SubmitFormState } from "@/lib/submissions/actions";

const projectTypeOptions = [
  "Countertop Project",
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Cabinets",
  "Backsplash",
  "Vanity",
  "Other Remodeling Services",
];

const initialState: SubmitFormState = { status: "idle" };

export function EstimateForm({ defaultAudience }: { defaultAudience?: "contractor" }) {
  const [state, formAction] = useActionState(submitForm, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-sm border border-brass/40 bg-brass/5 p-8 text-center">
        <h2 className="font-serif text-2xl font-bold text-ink">Thank you!</h2>
        <p className="mt-2 text-ink/70">
          We&apos;ve received your request and will follow up within one business day. A
          confirmation email is on its way to you now.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="type" value={defaultAudience === "contractor" ? "contractor" : "estimate"} />
      {defaultAudience && <input type="hidden" name="audience" value={defaultAudience} />}
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className="font-serif text-xl font-bold text-ink mb-4">Project Type</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {projectTypeOptions.map((option) => (
            <label key={option} className="flex items-center gap-2 text-sm text-ink/85">
              <input
                type="checkbox"
                name="projectTypes"
                value={option}
                className="h-4 w-4 rounded border-stone-300 text-brass focus:ring-brass"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid sm:grid-cols-2 gap-5">
        <legend className="font-serif text-xl font-bold text-ink mb-1 sm:col-span-2">
          Your Information
        </legend>
        <Field label="Full Name" htmlFor="name" required>
          <input id="name" name="name" required className={inputClass} />
        </Field>
        <Field label="Phone Number" htmlFor="phone" required>
          <input id="phone" name="phone" type="tel" required className={inputClass} />
        </Field>
        <Field label="Email Address" htmlFor="email" required>
          <input id="email" name="email" type="email" required className={inputClass} />
        </Field>
        <Field label="Preferred Contact Method" htmlFor="preferredContact">
          <select id="preferredContact" name="preferredContact" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            <option value="phone">Phone</option>
            <option value="email">Email</option>
            <option value="text">Text</option>
          </select>
        </Field>
      </fieldset>

      <fieldset className="grid sm:grid-cols-2 gap-5">
        <legend className="font-serif text-xl font-bold text-ink mb-1 sm:col-span-2">
          Property Information
        </legend>
        <Field label="Project Address" htmlFor="propertyAddress" className="sm:col-span-2">
          <input id="propertyAddress" name="propertyAddress" className={inputClass} />
        </Field>
        <Field label="City" htmlFor="city">
          <input id="city" name="city" className={inputClass} />
        </Field>
        <Field label="ZIP Code" htmlFor="zip">
          <input id="zip" name="zip" className={inputClass} />
        </Field>
        <Field label="Type of Property" htmlFor="propertyType">
          <select id="propertyType" name="propertyType" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            <option value="single-family">Single-Family Home</option>
            <option value="condo">Condo</option>
            <option value="townhome">Townhome</option>
            <option value="multi-family">Multi-Family</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="I am a..." htmlFor="customerType">
          <select id="customerType" name="customerType" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            <option value="homeowner">Homeowner</option>
            <option value="contractor">Contractor</option>
            <option value="builder">Builder</option>
            <option value="property-manager">Property Manager</option>
          </select>
        </Field>
      </fieldset>

      <fieldset className="grid sm:grid-cols-2 gap-5">
        <legend className="font-serif text-xl font-bold text-ink mb-1 sm:col-span-2">
          Project Details
        </legend>
        <Field label="Approximate Timeline" htmlFor="timeline">
          <select id="timeline" name="timeline" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            <option value="asap">As soon as possible</option>
            <option value="1-3-months">1–3 months</option>
            <option value="3-6-months">3–6 months</option>
            <option value="6-plus-months">6+ months</option>
            <option value="just-exploring">Just exploring options</option>
          </select>
        </Field>
        <Field label="Preferred Material (if known)" htmlFor="preferredMaterial">
          <select id="preferredMaterial" name="preferredMaterial" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            <option value="granite">Granite</option>
            <option value="quartz">Quartz</option>
            <option value="quartzite">Quartzite</option>
            <option value="marble">Marble</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </Field>
        <Field label="Approximate Measurements" htmlFor="measurements" className="sm:col-span-2">
          <input
            id="measurements"
            name="measurements"
            placeholder="e.g. Kitchen island 6' x 3', counters roughly 30 linear ft"
            className={inputClass}
          />
        </Field>
        <Field label="Project Description" htmlFor="description" className="sm:col-span-2">
          <textarea id="description" name="description" rows={5} className={inputClass} />
        </Field>
        <Field label="Preferred Appointment Date" htmlFor="preferredDate">
          <input id="preferredDate" name="preferredDate" type="date" className={inputClass} />
        </Field>
        <Field label="Photos / Documents" htmlFor="files" className="sm:col-span-2">
          <input
            id="files"
            name="files"
            type="file"
            multiple
            accept="image/*,.pdf"
            className="w-full text-sm text-ink/70 file:mr-4 file:rounded-sm file:border-0 file:bg-graphite file:px-4 file:py-2 file:text-white file:font-semibold hover:file:bg-graphite-light"
          />
          <p className="mt-1 text-xs text-ink/50">
            Photos, floor plans, or measurements — up to 15MB each.
          </p>
        </Field>
      </fieldset>

      <TurnstileWidget />

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <SubmitButton>Submit Request</SubmitButton>
    </form>
  );
}
