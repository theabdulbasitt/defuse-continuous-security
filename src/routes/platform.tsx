import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/defuse/info-page";

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Platform — Defuse Autonomous Security" },
      {
        name: "description",
        content:
          "See how Defuse discovers attack surfaces, validates exploitable risk, and turns technical proof into engineering-ready findings.",
      },
      { property: "og:title", content: "Platform — Defuse Autonomous Security" },
      {
        property: "og:description",
        content:
          "Continuous discovery, autonomous probing, and verified findings for modern engineering teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformPage,
});

function PlatformPage() {
  return (
    <InfoPage
      eyebrow="the platform"
      title="From attack surface to actionable proof."
      description="Defuse connects continuous discovery, safe autonomous probing, and exploit validation in one engineering-focused security loop."
      sections={[
        {
          title: "Discover what changed",
          description:
            "Build a living map of public applications, APIs, cloud assets, and identity boundaries as your environment evolves.",
          bullets: [
            "Subdomain and shadow API discovery",
            "Deploy-aware surface mapping",
            "Exposed secret detection",
          ],
        },
        {
          title: "Probe with context",
          description:
            "Agents select tests based on the technology, authentication model, and business purpose of each asset—not a generic vulnerability checklist.",
          bullets: [
            "Business logic testing",
            "Authentication boundary analysis",
            "OWASP Top 10 coverage",
          ],
        },
        {
          title: "Validate before alerting",
          description:
            "Every high-severity finding is reproduced in an isolated workflow so your team receives evidence instead of scanner noise.",
          bullets: [
            "Reproduction steps and requests",
            "CWE and severity classification",
            "Technical proof for every validated finding",
          ],
        },
        {
          title: "Close the loop",
          description:
            "Route findings into the engineering tools your team already uses and automatically retest after a fix ships.",
          bullets: ["Release-gate feedback", "Fix retesting", "Audit-ready evidence history"],
        },
      ]}
    />
  );
}
