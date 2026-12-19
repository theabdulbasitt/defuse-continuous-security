import { ArrowUpRight } from "lucide-react";
import { WaitlistTrigger } from "@/components/defuse/waitlist";

const paths = [
  {
    title: "Black-box",
    description:
      "Test your live application from the outside. Find exposed endpoints and broken authorization boundaries.",
    mode: "external",
  },
  {
    title: "White-box",
    description:
      "Trace the attack path through your code. Connect exploitable behavior to the missing check and its fix.",
    mode: "internal",
  },
  {
    title: "PR review",
    description:
      "Check changes before they merge. Bring scoped testing and regression evidence into your release workflow.",
    mode: "merge",
  },
] as const;

function ServiceIllustration({ mode }: { mode: "external" | "internal" | "merge" }) {
  return (
    <svg viewBox="0 0 360 260" aria-hidden="true" className="service-illustration">
      <defs>
        <pattern id={`dots-${mode}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="2" height="2" fill="currentColor" opacity=".28" />
        </pattern>
      </defs>
      <path d="M25 155 180 65 335 155 180 245Z" fill={`url(#dots-${mode})`} />
      {mode === "merge" ? (
        <g stroke="currentColor" strokeWidth="2" fill="none">
          <path d="M200 185V55l70 40v132M210 185V75l50 29v116M200 55l15-9 70 40v130l-15 11M210 105l50 29" />
          <path d="m80 158 52-30 52 30-52 30Z M80 158v55l52 30 52-30v-55M132 188v55" />
          <path d="m110 110 80 46 60-34" strokeDasharray="4 5" />
          <path d="m212 86 46 27" strokeWidth="7" />
        </g>
      ) : (
        <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="m180 40 92 53v108l-92 53-92-53V93Z" fill={`url(#dots-${mode})`} />
          <path d="m88 93 92 54 92-54M180 147v107" fill="none" />
          {mode === "external" ? (
            <>
              <path d="m135 201 22 13v26l-22-13Z" fill="currentColor" />
              <path
                d="m110 122 5 3v6l-5-3Zm0 30 5 3v6l-5-3Zm107-7 5-3v6l-5 3Zm25-15 5-3v6l-5 3Zm-25 45 5-3v6l-5 3Z"
                fill="currentColor"
              />
              <path d="m43 208 48-27M57 214l34-20" strokeDasharray="3 5" />
            </>
          ) : (
            <>
              <path d="m161 77 56 33-26 40 17 35-42 25M126 124l65 26" fill="none" strokeWidth="4" />
              <rect
                x="160"
                y="207"
                width="10"
                height="10"
                className="service-finding"
                stroke="none"
              />
            </>
          )}
        </g>
      )}
      <g fill="currentColor" opacity=".6">
        <rect x="50" y="82" width="3" height="3" />
        <rect x="296" y="171" width="4" height="4" />
        <rect x="282" y="61" width="3" height="3" />
        <rect x="70" y="225" width="3" height="3" />
      </g>
    </svg>
  );
}

export function ServicePaths() {
  return (
    <section className="section-band band-white" aria-label="Security service paths">
      <div className="site-width section-space">
        <p className="section-label">[ THREE WAYS TO TEST / PLANNED COVERAGE ]</p>
        <h2>
          Outside. Inside.
          <br />
          <span className="text-muted-foreground">At every code change.</span>
        </h2>
        <div className="service-path-grid">
          {paths.map((path) => (
            <article key={path.title} className="service-path-card">
              <div className="service-art">
                <ServiceIllustration mode={path.mode} />
              </div>
              <div className="service-card-heading">
                <h3>{path.title}</h3>
                <WaitlistTrigger className="size-10 p-0 text-primary">
                  <span className="sr-only">Request {path.title} access</span>
                  <ArrowUpRight />
                </WaitlistTrigger>
              </div>
              <p>{path.description}</p>
            </article>
          ))}
        </div>
        <p className="telemetry mt-8 text-muted-foreground">
          DEFUSE IS IN DEVELOPMENT · JOIN THE PRIVATE BETA WAITLIST
        </p>
      </div>
    </section>
  );
}
