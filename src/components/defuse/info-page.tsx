import { ArrowRight, Check } from "lucide-react";

import { WaitlistTrigger } from "@/components/defuse/waitlist";

export type InfoSection = {
  title: string;
  description: string;
  bullets?: string[];
};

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
    <div className="relative overflow-hidden">
      <div className="grid-surface pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-40" />
      <section className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pb-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            [ {eyebrow} ]
          </p>
          <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.08] tracking-[-0.05em] text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {description}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {sections.map((section, index) => (
            <article key={section.title} className="bg-card p-6 sm:p-8 lg:p-10">
              <span className="font-mono text-[10px] text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-5 text-xl font-medium tracking-[-0.025em] text-foreground sm:text-2xl">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{section.description}</p>
              {section.bullets ? (
                <ul className="mt-6 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-6 text-foreground/75"
                    >
                      <Check className="mt-1 size-3.5 shrink-0 text-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary/20 bg-primary/[0.05] p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-medium tracking-tight text-foreground">
              Put Defuse on your next release.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Join the private beta and help shape the first autonomous security cohort.
            </p>
          </div>
          <WaitlistTrigger className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
            Join waitlist{" "}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </WaitlistTrigger>
        </div>
      </section>
    </div>
  );
}
