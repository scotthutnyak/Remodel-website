import { z } from "zod";

export const submissionTypeSchema = z.enum(["estimate", "contractor", "contact"]);

export const submissionSchema = z.object({
  type: submissionTypeSchema,
  audience: z.string().optional(),

  name: z.string().trim().min(1, "Name is required"),
  phone: z.string().trim().min(7, "A valid phone number is required"),
  email: z.string().trim().email("A valid email is required"),
  preferredContact: z.string().optional(),

  propertyAddress: z.string().optional(),
  city: z.string().optional(),
  zip: z.string().optional(),
  propertyType: z.string().optional(),

  projectTypes: z.array(z.string()).optional(),
  timeline: z.string().optional(),
  customerType: z.string().optional(),
  preferredDate: z.string().optional(),

  description: z.string().optional(),
  measurements: z.string().optional(),
  preferredMaterial: z.string().optional(),

  // honeypot — must stay empty
  company: z.string().max(0).optional(),

  turnstileToken: z.string().min(1, "Please complete the verification"),
});

export type SubmissionInput = z.infer<typeof submissionSchema>;

export type UploadedFile = {
  url: string;
  filename: string;
  size: number;
};
