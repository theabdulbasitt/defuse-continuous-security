import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePaths } from "@/components/defuse/service-paths";
import { AttackPathVisual } from "@/components/defuse/attack-path-visual";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  GitBranch,
  LockKeyhole,
} from "lucide-react";
import {
  ExploitInspector,
  RemediationDiff,
  SurfaceGraph,
  ComparisonMatrix,
  ScopePolicy,
} from "@/components/defuse/security-artifacts";
import { WaitlistForm, WaitlistTrigger } from "@/components/defuse/waitlist";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Defuse — Continuous Offensive Security" },
      {
        name: "description",
        content:
          "Business-logic-aware security testing. Inspect multi-identity exploit chains, discover shadow APIs, and validate fixes. Request Defuse private beta access.",
      },
      { property: "og:title", content: "Defuse — Continuous Offensive Security" },
      {
        property: "og:description",
        content:
          "Attack paths, not scanner noise. Continuous offensive security with reproducible engineering evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
export function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="section-label">
      <span>{number}</span>
      <span>[ {children} ]</span>
    </p>
  );
}
const faqs = [
  [
    "What is available today?",
    "Defuse is in development. This site shows illustrative engine traces and planned workflows, not a running assessment of your assets. The private beta waitlist is open; we'll reach out as onboarding cohorts become available.",
  ],
  [
    "Can I test production safely?",
    "Defuse is designed around explicit allowlists, read-only discovery, non-destructive validation, excluded routes, and bounded request budgets. Invasive tests belong in isolated staging environments, not your production payment flow.",
  ],
  [
    "How does multi-identity testing work?",
    "You supply authorized test accounts across roles and tenants. The engine compares session context, replays object access across those identities, and checks whether the application enforces the expected authorization boundary.",
  ],
  [
    "What about request rates and scope?",
    "Each scope is intended to define allowed hosts, request budgets, concurrency, testing windows, and excluded paths. Discovery does not authorize testing a new host; explicit scope remains the boundary.",
  ],
  [
    "Does this replace an annual pentest or bug bounty?",
    "No. Human assessments and researchers bring independent judgment and creativity. Defuse is being built for repeatable testing between those engagements and after application changes.",
  ],
];
function Index() {
  return (
    <>
      <section className="home-hero section-band band-blue">
        <div className="site-width">
          <div className="hero-main">
            <div className="hero-copy">
              <p className="telemetry mb-6 text-primary">
                <span className="mr-2 inline-block size-1.5 bg-primary" />
                OFFENSIVE SECURITY ENGINEERING / PRIVATE BETA
              </p>
              <h1>
                Continuous
                <br />
                offensive security<span className="text-primary">.</span>
              </h1>
              <p className="hero-description">
                Find the attack paths your scanners can't see.
                <br className="hidden sm:block" /> Business logic. Tenant boundaries. Reproducible
                proof.
              </p>
              <div className="hero-actions mt-7 flex flex-wrap gap-3">
                <WaitlistTrigger className="h-11 rounded-sm px-5">
                  Request access
                  <ArrowUpRight />
                </WaitlistTrigger>
                <Button asChild variant="outline" className="h-11 rounded-sm px-5">
                  <a href="#exploit-evidence">
                    Inspect an exploit
                    <ArrowDown />
                  </a>
                </Button>
              </div>
              <p className="telemetry mt-5 text-muted-foreground">
                NO AGENT INSTALLATION <span className="mx-3 text-border">/</span> SCOPED BY YOU
              </p>
            </div>
            <div className="technical-surface">
              <AttackPathVisual />
            </div>
          </div>
          <div id="exploit-evidence" className="hero-artifact">
            <div className="artifact-ruler">
              <span>01 / FROM SESSION TO EXPLOIT</span>
              <span>THE PROOF IS THE PRODUCT</span>
            </div>
            <div className="technical-surface">
              <ExploitInspector compact />
            </div>
          </div>
        </div>
        <div className="signal-band">
          <div className="site-width grid gap-5 py-6 sm:grid-cols-3">
            <div>
              <span className="signal-number">01</span>
              <span>Discover the exposed surface</span>
            </div>
            <div>
              <span className="signal-number">02</span>
              <span>Test the authorization boundary</span>
            </div>
            <div>
              <span className="signal-number">03</span>
              <span>Prove the exploit. Verify the fix.</span>
            </div>
          </div>
        </div>
      </section>
      <ServicePaths />
      <section className="section-band band-blue">
        <div className="section-space site-width">
          <SectionLabel number="01">BUSINESS LOGIC, NOT SIGNATURES</SectionLabel>
          <div className="section-heading-row">
            <h2>
              A valid session.
              <br />
              An invalid permission.
            </h2>
            <p>
              A scanner sees a successful request. An attacker sees another tenant's invoice. Defuse
              is being built to understand the difference—with identity-aware tests and the evidence
              to back them up.
            </p>
          </div>
          <div className="technical-facts">
            <div>
              <span className="telemetry text-primary">[ IDENTITY CONTEXT ]</span>
              <h3>One endpoint. Two perspectives.</h3>
              <p>
                Compare users, roles, and tenants—not just payloads. Expose authorization gaps that
                disappear inside a single session.
              </p>
            </div>
            <div>
              <span className="telemetry text-critical">[ VERIFIED IMPACT ]</span>
              <h3>Requests you can reproduce.</h3>
              <p>
                Trace the complete path from authorized baseline to cross-tenant access. Every
                example shows what should have happened and what did.
              </p>
            </div>
            <div>
              <span className="telemetry text-muted-foreground">[ ENGINEERING HANDOFF ]</span>
              <h3>Enough context to fix it.</h3>
              <p>
                Endpoint, identity, object, and response. The same artifact supports triage,
                remediation, and regression testing.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-band band-white">
        <div className="site-width section-space">
          <SectionLabel number="02">DISCOVER / REMEDIATE</SectionLabel>
          <div className="section-heading-row">
            <h2>
              Know what's exposed.
              <br />
              Close what matters.
            </h2>
            <p>
              From the API nobody inventoried to the missing tenant check. A continuous security
              loop that ends in application code—not another PDF.
            </p>
          </div>
          <div className="artifact-pair">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-medium">The surface beyond your inventory</h3>
                <GitBranch className="size-4 text-primary" />
              </div>
              <div className="technical-surface">
                <SurfaceGraph />
              </div>
              <p className="artifact-caption">
                Untracked endpoints are still endpoints. Map shadow APIs, staging hosts, and schema
                exposure inside your authorized scope.
              </p>
            </div>
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-medium">Fix the boundary in the code</h3>
                <span className="telemetry text-primary">+7 / −1</span>
              </div>
              <div className="technical-surface">
                <RemediationDiff />
              </div>
              <p className="artifact-caption">
                Bind object retrieval to the authenticated tenant. Replay the original request
                against the patch to verify isolation.
              </p>
            </div>
          </div>
          <Link to="/services" className="mt-7 inline-flex items-center gap-2 text-xs text-primary">
            Explore the full coverage plan
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </section>
      <section className="section-band band-blue">
        <div className="site-width section-space">
          <SectionLabel number="03">A DIFFERENT ASSESSMENT MODEL</SectionLabel>
          <div className="section-heading-row">
            <h2>
              Software moves.
              <br />
              Your security should, too.
            </h2>
            <p>
              Annual assessments have a place. Pattern matching has a place. Neither was built to
              continuously reason about your application's authorization logic.
            </p>
          </div>
          <div className="technical-surface">
            <ComparisonMatrix />
          </div>
          <p className="mt-4 font-mono text-[9px] text-muted-foreground">
            DEFUSE COLUMN REPRESENTS THE PLANNED ENGINE CAPABILITIES. COVERAGE DEPENDS ON YOUR
            SCOPE.
          </p>
        </div>
      </section>
      <section className="section-band band-white">
        <div className="site-width section-space">
          <SectionLabel number="04">EXPLICIT SCOPE / BOUNDED EXECUTION</SectionLabel>
          <div className="safety-layout">
            <div>
              <h2>
                Offensive by design.
                <br />
                Controlled by you.
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
                An engine shouldn't improvise its permissions. Defuse is designed to operate within
                your allowed hosts, test identities, and execution policies. Nothing outside the
                boundary.
              </p>
              <div className="mt-7 space-y-4">
                {[
                  "Read-only discovery and non-destructive profiles",
                  "Excluded routes and bounded request budgets",
                  "Short-lived credentials and redacted evidence",
                ].map((s) => (
                  <p key={s} className="flex gap-3 text-xs text-foreground">
                    <Check className="size-3.5 shrink-0 text-primary" />
                    {s}
                  </p>
                ))}
              </div>
              <Button asChild variant="link" className="mt-6 px-0 text-xs">
                <Link to="/security">
                  Read the security architecture
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="technical-surface">
              <ScopePolicy />
            </div>
          </div>
        </div>
      </section>
      <section className="section-band band-blue">
        <div className="site-width section-space">
          <SectionLabel number="05">BEFORE YOU REQUEST ACCESS</SectionLabel>
          <div className="faq-layout">
            <h2>
              The practical
              <br />
              questions.
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {faqs.map(([q, a], i) => (
                <details key={q} open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-medium">
                    {q}
                    <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 pr-5 text-sm leading-7 text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="access-section section-band band-white">
        <div className="site-width section-space">
          <SectionLabel number="06">DEVELOPER ACCESS / COHORT 01</SectionLabel>
          <div className="access-layout">
            <div>
              <h2>
                Get your
                <br />
                access pass<span className="text-primary">.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
                For AppSec teams and engineers who want proof, not noise. Help shape the first
                Defuse release.
              </p>
              <p className="telemetry mt-8 flex items-center gap-2 text-muted-foreground">
                <LockKeyhole className="size-3" />
                PRIVATE SIGNUP. NO PUBLIC DIRECTORY.
              </p>
            </div>
            <div className="access-station">
              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <span className="telemetry text-primary">[ DEVELOPER ACCESS PASS ]</span>
                <span className="telemetry text-muted-foreground">DEF / 001</span>
              </div>
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
