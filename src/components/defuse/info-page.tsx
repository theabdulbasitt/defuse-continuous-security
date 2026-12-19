import { ServicePaths } from "@/components/defuse/service-paths";
import { ArrowRight, Check } from "lucide-react";
import { WaitlistTrigger } from "@/components/defuse/waitlist";
export type InfoSection = { title: string; description: string; bullets?: string[] };
export function InfoPage({
  eyebrow,
  title,
  description,
  sections,
  showServicePaths = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: InfoSection[];
  showServicePaths?: boolean;
}) {
  return (
    <>
      <section className="info-hero section-band band-blue">
        <div className="site-width">
          <p className="telemetry mb-6 text-primary">[ {eyebrow.toUpperCase()} / DEFUSE ]</p>
          <h1>{title}</h1>
          <p className="description">{description}</p>
        </div>
      </section>
      {showServicePaths && <ServicePaths />}
      <div className="info-sections">
        {sections.map((section, i) => (
          <section
            key={section.title}
            className={`section-band ${(i + (showServicePaths ? 1 : 0)) % 2 === 0 ? "band-white" : "band-blue"}`}
          >
            <article className="site-width info-row">
              <span className="telemetry pt-2 text-primary">0{i + 1}</span>
              <h2>{section.title}</h2>
              <div>
                <p>{section.description}</p>
                {section.bullets && (
                  <ul className="mt-4 space-y-3">
                    {section.bullets.map((b) => (
                      <li className="flex items-start gap-2 text-xs leading-5" key={b}>
                        <Check className="mt-1 size-3 shrink-0 text-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </section>
        ))}
        <section
          className={`section-band ${(sections.length + (showServicePaths ? 1 : 0)) % 2 === 0 ? "band-white" : "band-blue"}`}
        >
          <div className="site-width info-cta">
            <div>
              <h2>A shorter path from finding to fix.</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Defuse is in development. Join the first private beta cohort.
              </p>
            </div>
            <WaitlistTrigger className="h-11 shrink-0 rounded-sm px-5">
              Request access
              <ArrowRight />
            </WaitlistTrigger>
          </div>
        </section>
      </div>
    </>
  );
}
