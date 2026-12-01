import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/defuse/info-page";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — Defuse" },
      {
        name: "description",
        content:
          "Answers about Defuse scoping, agent safety, request limits, scanners, bug bounties, deployment, and early access.",
      },
      { property: "og:title", content: "Frequently Asked Questions — Defuse" },
      {
        property: "og:description",
        content:
          "Practical answers on testing scope, identity context, safety controls, and Defuse early access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <InfoPage
      eyebrow="questions, answered"
      title="Scope, safety, and the first release."
      description="The practical details about scope, safety, testing behavior, and how Defuse fits alongside the tools and programs you already trust."
      sections={[
        {
          title: "Is Defuse available now?",
          description:
            "Defuse is in development. The interactive traces on this site are illustrative, using synthetic applications and identities. The waitlist is live; onboarding will open in cohorts.",
        },
        {
          title: "What can Defuse test?",
          description:
            "You choose the web applications, API hosts, cloud accounts, and staging environments in scope. Defuse uses that allowlist as the boundary for discovery and validation.",
        },
        {
          title: "Are agents safe for production?",
          description:
            "Production policies are designed around read-only discovery, bounded request rates, excluded paths, and non-destructive validation. More invasive testing can be restricted to isolated staging environments.",
        },
        {
          title: "How are rate limits controlled?",
          description:
            "Each scope can define its own request budget, concurrency, testing windows, and blocked routes. Agents stop when those limits are reached.",
        },
        {
          title: "Does this replace scanners or bug bounties?",
          description:
            "Defuse is designed to complement them. Scanners provide broad known-issue checks and bug bounties bring human creativity; Defuse continuously probes changing attack surfaces and validates exploitable paths in between.",
        },
        {
          title: "Do we need to install an agent?",
          description:
            "No persistent host agent is required. Defuse uses externally scoped testing and short-lived, isolated execution for each assessment.",
        },
        {
          title: "How does early access work?",
          description:
            "Join the waitlist with your work email, company, and role. We’ll use that context to shape focused onboarding cohorts and reach out when a suitable place opens.",
        },
      ]}
    />
  );
}
