import { z } from "zod";

export const waitlistRoles = ["founder", "security", "engineering", "other"] as const;

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Enter your work email.")
    .max(254, "Email must be less than 254 characters.")
    .email("Enter a valid email address."),
  company: z
    .string()
    .trim()
    .min(2, "Enter your company name.")
    .max(100, "Company must be less than 100 characters."),
  role: z.enum(waitlistRoles, "Choose the role that fits you best."),
  website: z.string().max(0).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
