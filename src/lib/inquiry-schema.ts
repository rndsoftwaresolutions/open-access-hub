import { z } from "zod";

export const inquirySchema = z.object({
  kind: z.enum(["interest", "contact", "career"]),
  full_name: z.string().trim().min(1, "Please enter your name").max(200),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(40).default(""),
  subject: z.string().trim().max(200).default(""),
  message: z.string().trim().max(5000).default(""),
  details: z.record(z.string().max(1000)).default({}),
});

export type InquiryInput = z.input<typeof inquirySchema>;

export const jobSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1).max(200),
  department: z.string().max(200).default(""),
  location: z.string().max(200).default(""),
  employment_type: z.string().max(100).default("Full-time"),
  experience: z.string().max(100).default(""),
  summary: z.string().max(3000).default(""),
  responsibilities: z.array(z.string().max(500)).default([]),
  requirements: z.array(z.string().max(500)).default([]),
  published: z.boolean().default(true),
  sort_order: z.number().int().default(0),
});
