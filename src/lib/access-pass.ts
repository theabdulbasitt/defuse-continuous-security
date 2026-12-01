import type { WaitlistInput } from "@/lib/waitlist-schema";

// Preserve the existing database role categories while making the access form precise.
export const accessRoles: { value: WaitlistInput["role"]; label: string }[] = [
  { value: "security", label: "AppSec / Security Engineer" },
  { value: "engineering", label: "Staff Developer" },
  { value: "other", label: "VP / CISO" },
  { value: "founder", label: "Founder" },
];

export function accessTicketId(queueNumber: number) {
  return `DEF-${String(queueNumber).padStart(4, "0")}`;
}
export function accessReferralUrl(origin: string, queueNumber: number) {
  const url = new URL("/", origin);
  url.searchParams.set("ref", accessTicketId(queueNumber));
  return url.toString();
}
