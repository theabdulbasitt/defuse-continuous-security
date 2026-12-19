import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/defuse/info-page";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Security Services — Defuse" },
      {
        name: "description",
        content:
          "Explore Defuse services for API and web pentesting, cloud posture, exploit validation, CI/CD, attack surface monitoring, and compliance.",
      },
      { property: "og:title", content: "Security Services — Defuse" },
      {
        property: "og:description",
        content:
          "Planned coverage for applications, cloud identities, releases, and audit evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <InfoPage
      showServicePaths
      eyebrow="continuous coverage"
      title="Security coverage, from endpoint to evidence."
      description="Defuse is being built to cover the full security validation lifecycle, from the first deployed endpoint to the evidence your auditor needs."
      sections={[
        {
          title: "Business-Logic API & Web Testing",
          description:
            "Multi-identity session analysis, object-level authorization checks, and stateful business-logic testing.",
          bullets: [
            "Business logic flaws",
            "OWASP Top 10",
            "Authentication and authorization bypass",
          ],
        },
        {
          title: "Cloud & IAM Posture",
          description: "Find exploitable cloud drift and identity paths across your environment.",
          bullets: [
            "Kubernetes exposure",
            "AWS and GCP configuration drift",
            "Least-privilege analysis",
          ],
        },
        {
          title: "Reproducible Exploit Validation",
          description: "Turn theoretical signals into reproducible, prioritized engineering work.",
          bullets: [
            "Validated working exploits",
            "Severity and CWE context",
            "Fix-focused technical proof",
          ],
        },
        {
          title: "CI/CD Release Guard",
          description: "Probe changes when they are cheapest to fix: before production.",
          bullets: ["Pull request triggers", "Staging deploy testing", "Regression retesting"],
        },
        {
          title: "Attack Surface Monitoring",
          description: "Continuously map the assets your official inventory misses.",
          bullets: ["Subdomains and shadow APIs", "Exposed secrets", "New external services"],
        },
        {
          title: "Compliance & Audit Readiness",
          description: "Keep a current evidence trail rather than reconstructing it at audit time.",
          bullets: ["SOC 2 Type II", "HIPAA and ISO 27001", "Continuous control evidence"],
        },
      ]}
    />
  );
}
