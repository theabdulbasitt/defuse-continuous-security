import { describe, expect, it } from "vitest";

import { waitlistSchema } from "@/lib/waitlist-schema";

const validSubmission = {
  email: "  FOUNDER@ACME.COM ",
  company: "  Acme Systems  ",
  role: "founder",
  website: "",
};

describe("waitlist validation", () => {
  it("trims company details and normalizes the email before storage", () => {
    const result = waitlistSchema.parse(validSubmission);

    expect(result.email).toBe("founder@acme.com");
    expect(result.company).toBe("Acme Systems");
  });

  it("rejects an invalid email address", () => {
    const result = waitlistSchema.safeParse({ ...validSubmission, email: "not-an-email" });

    expect(result.success).toBe(false);
  });

  it("rejects roles outside the four supported waitlist choices", () => {
    const result = waitlistSchema.safeParse({ ...validSubmission, role: "administrator" });

    expect(result.success).toBe(false);
  });

  it("rejects a company name over 100 characters", () => {
    const result = waitlistSchema.safeParse({ ...validSubmission, company: "A".repeat(101) });

    expect(result.success).toBe(false);
  });
});
