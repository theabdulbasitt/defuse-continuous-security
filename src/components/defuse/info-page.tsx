import { ArrowRight, Check } from "lucide-react";
import { WaitlistTrigger } from "@/components/defuse/waitlist";
export type InfoSection = { title: string; description: string; bullets?: string[] };
export function InfoPage({
  eyebrow,
  title,
  description,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: InfoSection[];
}) {
  return (
    <>
      <section className="info-hero">
        <div className="site-width">
          <p className="telemetry mb-6 text-primary">[ {eyebrow.toUpperCase()} / DEFUSE ]</p>
          <h1>{title}</h1>
          <p className="description">{description}</p>
        </div>
      </section>
      <section className="site-width info-sections">
        {sections.map((section, i) => (
          <article key={section.title} className="info-row">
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
        ))}
        <div className="info-cta">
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
    </>
  );
}
