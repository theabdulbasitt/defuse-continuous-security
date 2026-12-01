import { describe, expect, it } from "vitest";
import { accessRoles, accessTicketId, accessReferralUrl } from "@/lib/access-pass";
import { waitlistSchema } from "@/lib/waitlist-schema";

describe("developer access pass", () => {
  it("formats queue position 482 as the requested ticket ID", () => {
    expect(accessTicketId(482)).toBe("DEF-0482");
  });
  it("builds a one-click referral URL with the real ticket ID", () => {
    expect(accessReferralUrl("https://defuse.example", 482)).toBe(
      "https://defuse.example/?ref=DEF-0482",
    );
  });
  it("keeps all four requested roles compatible with private signup storage", () => {
    expect(accessRoles.map((r) => r.label)).toEqual([
      "AppSec / Security Engineer",
      "Staff Developer",
      "VP / CISO",
      "Founder",
    ]);
    for (const role of accessRoles) {
      expect(
        waitlistSchema.parse({
          email: "engineer@example.com",
          company: "Northstar",
          role: role.value,
        }).role,
      ).toBe(role.value);
    }
  });
});
