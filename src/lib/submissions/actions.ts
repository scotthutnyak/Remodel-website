"use server";

import { headers } from "next/headers";
import { db } from "@/lib/db";
import { submissionSchema } from "./schema";
import { verifyTurnstile } from "@/lib/turnstile";
import { uploadSubmissionFiles } from "@/lib/upload";
import { sendInternalNotification, sendCustomerConfirmation } from "@/lib/email";

export type SubmitFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitForm(
  _prevState: SubmitFormState,
  formData: FormData
): Promise<SubmitFormState> {
  const raw = {
    type: formData.get("type"),
    audience: formData.get("audience") || undefined,
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    preferredContact: formData.get("preferredContact") || undefined,
    propertyAddress: formData.get("propertyAddress") || undefined,
    city: formData.get("city") || undefined,
    zip: formData.get("zip") || undefined,
    propertyType: formData.get("propertyType") || undefined,
    projectTypes: formData.getAll("projectTypes").map(String),
    timeline: formData.get("timeline") || undefined,
    customerType: formData.get("customerType") || undefined,
    preferredDate: formData.get("preferredDate") || undefined,
    description: formData.get("description") || undefined,
    measurements: formData.get("measurements") || undefined,
    preferredMaterial: formData.get("preferredMaterial") || undefined,
    company: formData.get("company") || "",
    turnstileToken: formData.get("turnstileToken") || "",
  };

  const parsed = submissionSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
    };
  }

  const submission = parsed.data;

  // Honeypot: if filled, silently "succeed" without doing anything.
  if (submission.company) {
    return { status: "success" };
  }

  const headersList = await headers();
  const remoteIp = headersList.get("x-forwarded-for")?.split(",")[0]?.trim();

  const validCaptcha = await verifyTurnstile(submission.turnstileToken, remoteIp);
  if (!validCaptcha) {
    return { status: "error", message: "Spam verification failed. Please try again." };
  }

  const files = formData.getAll("files").filter((f): f is File => f instanceof File);
  const uploadedFiles = await uploadSubmissionFiles(files);

  await db.query(
    `insert into submissions (
      type, audience, name, phone, email, preferred_contact,
      property_address, city, zip, property_type,
      project_types, timeline, customer_type, preferred_date,
      description, measurements, preferred_material, files
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`,
    [
      submission.type,
      submission.audience ?? null,
      submission.name,
      submission.phone,
      submission.email,
      submission.preferredContact ?? null,
      submission.propertyAddress ?? null,
      submission.city ?? null,
      submission.zip ?? null,
      submission.propertyType ?? null,
      submission.projectTypes ?? [],
      submission.timeline ?? null,
      submission.customerType ?? null,
      submission.preferredDate || null,
      submission.description ?? null,
      submission.measurements ?? null,
      submission.preferredMaterial ?? null,
      JSON.stringify(uploadedFiles),
    ]
  );

  await Promise.all([
    sendInternalNotification(submission, uploadedFiles),
    sendCustomerConfirmation(submission),
  ]);

  return { status: "success" };
}
