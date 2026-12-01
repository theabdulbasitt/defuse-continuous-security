import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/defuse/info-page";

export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [
      { title: "Security Architecture — Defuse" },
      {
        name: "description",
        content:
          "Learn how Defuse is designed around scoped permissions, isolated execution, rate limits, and reproducible security evidence.",
      },
      { property: "og:title", content: "Security Architecture — Defuse" },
      {
        property: "og:description",
        content:
          "Read-only scoped access, isolated agents, controlled testing, and validated findings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <InfoPage
      eyebrow="safe by design"
      title="Autonomous does not mean unbounded."
      description="Defuse is designed around explicit scopes, isolated execution, and controlled testing windows so security work stays aligned with your engineering constraints."
      sections={[
        {
          title: "Scoped by you",
          description:
            "You define the environments, hostnames, and authentication contexts that agents can assess. Anything outside that scope stays untouched.",
          bullets: [
            "Explicit asset allowlists",
            "Environment-specific rules",
            "Read-only discovery permissions",
          ],
        },
        {
          title: "Isolated execution",
          description:
            "Each assessment runs in its own controlled worker with task-specific credentials and a bounded lifetime.",
          bullets: [
            "No persistent agent installation",
            "Short-lived task credentials",
            "Separated customer workloads",
          ],
        },
        {
          title: "Controlled probe behavior",
          description:
            "Testing policies constrain request rates, excluded routes, and potentially disruptive actions before execution begins.",
          bullets: [
            "Configurable rate limits",
            "Production-safe test profiles",
            "Blocked destructive actions",
          ],
        },
        {
          title: "Evidence without exposure",
          description:
            "Findings include enough technical context to reproduce and fix the issue while minimizing sensitive response data.",
          bullets: [
            "Redacted proof artifacts",
            "Role-ready remediation context",
            "Retestable evidence history",
          ],
        },
      ]}
    />
  );
}
