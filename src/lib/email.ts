import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";
import type { SubmissionInput, UploadedFile } from "@/lib/submissions/schema";

const resend = new Resend(process.env.RESEND_API_KEY);

// Uses Resend's shared sandbox sender until a custom domain is verified in Resend.
const FROM = `${siteConfig.name} Website <onboarding@resend.dev>`;

const typeLabels: Record<string, string> = {
  estimate: "Estimate Request",
  contractor: "Contractor / Builder Request",
  contact: "Contact Message",
};

function formatSubmission(submission: SubmissionInput, files: UploadedFile[]) {
  const rows: [string, string | undefined][] = [
    ["Name", submission.name],
    ["Phone", submission.phone],
    ["Email", submission.email],
    ["Preferred contact method", submission.preferredContact],
    ["Property address", submission.propertyAddress],
    ["City", submission.city],
    ["ZIP", submission.zip],
    ["Property type", submission.propertyType],
    ["Project type(s)", submission.projectTypes?.join(", ")],
    ["Timeline", submission.timeline],
    ["Customer type", submission.customerType],
    ["Preferred appointment date", submission.preferredDate],
    ["Preferred material", submission.preferredMaterial],
    ["Measurements", submission.measurements],
    ["Description", submission.description],
  ];

  const rowsHtml = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:600;">${label}</td><td>${value}</td></tr>`)
    .join("");

  const filesHtml = files.length
    ? `<p><strong>Attached files:</strong></p><ul>${files
        .map((f) => `<li><a href="${f.url}">${f.filename}</a></li>`)
        .join("")}</ul>`
    : "";

  return `<table>${rowsHtml}</table>${filesHtml}`;
}

export async function sendInternalNotification(
  submission: SubmissionInput,
  files: UploadedFile[]
) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping internal notification email.");
    return;
  }

  const { error } = await resend.emails.send({
    from: FROM,
    to: siteConfig.notificationEmail,
    replyTo: submission.email,
    subject: `New ${typeLabels[submission.type] ?? "Submission"} from ${submission.name}`,
    html: formatSubmission(submission, files),
  });

  if (error) console.error("[email] internal notification failed:", error);
}

export async function sendCustomerConfirmation(submission: SubmissionInput) {
  if (!process.env.RESEND_API_KEY) return;

  const { error } = await resend.emails.send({
    from: FROM,
    to: submission.email,
    subject: `We received your request — ${siteConfig.name}`,
    html: `
      <p>Hi ${submission.name},</p>
      <p>Thanks for reaching out to ${siteConfig.name}. We've received your ${
        typeLabels[submission.type]?.toLowerCase() ?? "submission"
      } and our team will follow up within one business day.</p>
      <p>If you need to reach us sooner, call ${siteConfig.phone} or reply to this email.</p>
      <p>— ${siteConfig.name}</p>
    `,
  });

  if (error) console.error("[email] customer confirmation failed:", error);
}
