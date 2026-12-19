import { createFileRoute } from "@tanstack/react-router";
import {
  ExploitInspector,
  RemediationDiff,
  SurfaceGraph,
  ComparisonMatrix,
} from "@/components/defuse/security-artifacts";
import { WaitlistTrigger } from "@/components/defuse/waitlist";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Offensive Engine — Defuse Platform" },
      {
        name: "description",
        content:
          "Inspect Defuse's planned offensive security workflow: surface discovery, multi-identity exploit validation, code remediation, and regression testing.",
      },
      { property: "og:title", content: "Offensive Engine — Defuse Platform" },
      {
        property: "og:description",
        content:
          "From exposed endpoint to reproducible attack path to verified code patch. Explore illustrative Defuse engine artifacts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformPage,
});
function PlatformPage() {
  return (
    <>
      <section className="info-hero section-band band-blue">
        <div className="site-width">
          <p className="telemetry mb-6 text-primary">[ OFFENSIVE ENGINE / DEFUSE ]</p>
          <h1>
            From exposed endpoint
            <br />
            to verified attack path.
          </h1>
          <p className="description">
            Discovery, identity-aware testing, and remediation in one evidence trail. Explore the
            planned engine workflow through synthetic, reproducible examples.
          </p>
        </div>
      </section>
      <section className="section-band band-white">
        <div className="site-width section-space">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl">01 / Inspect the identity boundary</h2>
            <span className="telemetry text-critical">CWE-639 · BOLA</span>
          </div>
          <div className="technical-surface">
            <ExploitInspector />
          </div>
          <div className="artifact-pair mt-14">
            <div>
              <h2 className="mb-6 text-2xl">02 / Map the surface</h2>
              <div className="technical-surface">
                <SurfaceGraph />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-2xl">03 / Remediate and replay</h2>
              <div className="technical-surface">
                <RemediationDiff />
              </div>
            </div>
          </div>
          <h2 className="mb-7 mt-16 text-2xl">04 / Change the assessment model</h2>
          <div className="technical-surface">
            <ComparisonMatrix />
          </div>
          <div className="info-cta">
            <div>
              <h2>Put evidence in your engineering loop.</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Private beta is coming. Reserve your developer access pass.
              </p>
            </div>
            <WaitlistTrigger className="h-11 rounded-sm">
              Request access
              <ArrowRight />
            </WaitlistTrigger>
          </div>
        </div>
      </section>
    </>
  );
}
