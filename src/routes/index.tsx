import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleX,
  CloudCog,
  Code2,
  FileCheck2,
  Fingerprint,
  GitPullRequest,
  KeyRound,
  LockKeyhole,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { AgentDemo } from "@/components/defuse/agent-demo";
import { WaitlistForm, WaitlistTrigger } from "@/components/defuse/waitlist";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Defuse — Security at the Speed of Software" },
      {
        name: "description",
        content:
          "Autonomous AI agents that continuously probe, validate, and neutralize vulnerabilities across your APIs, cloud, and web apps. Join the Defuse private beta.",
      },
      { property: "og:title", content: "Defuse — Security at the Speed of Software" },
      {
        property: "og:description",
        content:
          "Continuous autonomous pentesting. Verified findings. Less than 1% false positives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services: { icon: LucideIcon; title: string; description: string; tags: string[] }[] = [
  {
    icon: Braces,
    title: "Autonomous API & Web Pentesting",
    description:
      "Agents reason through your application logic to find the vulnerabilities signature-based tools miss.",
    tags: ["Business logic", "OWASP Top 10", "Auth bypass"],
  },
  {
    icon: CloudCog,
    title: "Continuous Cloud & IAM Posture",
    description:
      "Map configuration drift and identity paths before they become an attacker’s shortest route in.",
    tags: ["Kubernetes", "AWS / GCP", "Least privilege"],
  },
  {
    icon: ScanSearch,
    title: "AI Exploit Validation",
    description:
      "Every critical finding arrives with working proof, so engineers fix verified risk—not theoretical noise.",
    tags: ["Working proof", "Severity context", "Rapid retest"],
  },
  {
    icon: GitPullRequest,
    title: "CI/CD Release Guard",
    description:
      "Autonomous probing triggered on pull requests and staging deploys catches risk before production.",
    tags: ["Pull requests", "Staging", "Regression checks"],
  },
  {
    icon: Radar,
    title: "Attack Surface Monitoring",
    description:
      "Continuously discover the subdomains, shadow APIs, and exposed secrets your inventory doesn’t know about.",
    tags: ["Subdomains", "Shadow APIs", "Exposed secrets"],
  },
  {
    icon: FileCheck2,
    title: "Compliance & Audit Readiness",
    description:
      "Turn continuous testing into a living evidence trail for your next audit—not another screenshot scramble.",
    tags: ["SOC 2 Type II", "HIPAA", "ISO 27001"],
  },
];

const faqs = [
  {
    question: "What can Defuse test?",
    answer:
      "You define the web applications, API hosts, cloud accounts, and environments in scope. Defuse uses that explicit allowlist as its boundary for discovery and validation, so out-of-scope assets stay untouched.",
  },
  {
    question: "Are autonomous agents safe to run against production?",
    answer:
      "Defuse is designed around non-destructive testing profiles, read-only scoped discovery, excluded routes, and controlled request budgets. More invasive validation can be isolated to staging environments while production remains tightly constrained.",
  },
  {
    question: "How do you control request rates and testing windows?",
    answer:
      "Each scope can set its own concurrency, request budget, blocked paths, and testing windows. Agents operate inside those rules and stop when the defined limit is reached.",
  },
  {
    question: "How is this different from a vulnerability scanner?",
    answer:
      "Scanners match known patterns. Defuse reasons about application behavior, chains weak signals into attack paths, and reproduces the result before calling it a finding. Your team gets technical proof rather than another list of possibilities.",
  },
  {
    question: "Does Defuse replace a bug bounty program?",
    answer:
      "No. Bug bounties bring diverse human creativity, while Defuse provides consistent coverage between audits and on every release. The two work well together: autonomous validation handles continuous depth so researchers can focus on novel attack classes.",
  },
  {
    question: "Do we need to install anything?",
    answer:
      "No persistent host agent is required. Testing is externally scoped and runs in short-lived isolated workers with task-specific credentials and bounded permissions.",
  },
];

function SectionTag({ children }: { children: string }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">[ {children} ]</p>
  );
}

function Index() {
  return (
    <>
      <section className="hero-aurora relative overflow-hidden">
        <div className="grid-surface pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12 lg:px-10 lg:py-24 xl:gap-20">
          <div className="max-w-[650px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
              <Sparkles className="size-3" />
              Next-generation autonomous security
            </div>
            <h1 className="text-gradient mt-7 text-balance text-[48px] font-medium leading-[1.02] tracking-[-0.06em] sm:text-[62px] lg:text-[66px] xl:text-[72px]">
              Security at the speed of software.
            </h1>
            <p className="mt-6 max-w-[590px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Autonomous AI agents that continuously probe, validate, and neutralize vulnerabilities
              across your APIs, cloud, and web apps.
            </p>
            <div className="mt-8 max-w-[600px] rounded-2xl border border-border bg-card/65 p-4 backdrop-blur-sm sm:p-5">
              <WaitlistForm compact />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole className="size-3 text-primary/70" /> Read-only scoped access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="size-3 text-primary/70" /> No agents to install
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3 text-primary/70" /> Private beta
              </span>
            </div>
          </div>
          <AgentDemo />
        </div>
      </section>

      <section
        aria-label="Defuse performance targets"
        className="border-y border-border bg-card/35"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {[
            { value: "< 1%", label: "False positive rate", icon: Target },
            { value: "24 / 7", label: "Continuous surface coverage", icon: Radar },
            { value: "< 15 min", label: "Time to validated exploits", icon: Timer },
          ].map((metric) => (
            <div
              key={metric.label}
              className="flex items-center gap-5 py-7 sm:justify-center sm:px-5 lg:py-9"
            >
              <metric.icon className="size-5 text-primary/70" strokeWidth={1.5} />
              <div>
                <p className="font-mono text-2xl tracking-[-0.05em] text-foreground sm:text-[28px]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <SectionTag>the problem</SectionTag>
          <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl">
            Your software ships daily. Your pentest shouldn’t expire tomorrow.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            Point-in-time assessments create a snapshot. Modern engineering needs a living security
            feedback loop.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card/45 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-muted-foreground">The old way</h3>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                Point-in-time
              </span>
            </div>
            <div className="my-7 h-px bg-border" />
            <ul className="space-y-5">
              {[
                "Six-figure annual pentest engagements",
                "Weeks lost to scoping and scheduling",
                "80-page PDF reports that go stale on arrival",
                "Blind to new risk between audits",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-muted-foreground sm:text-[15px]"
                >
                  <CircleX className="mt-1 size-4 shrink-0 text-muted-foreground/60" /> {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-border bg-background/35 p-4 font-mono text-[10px] leading-6 text-muted-foreground/60">
              LAST ASSESSMENT: 147 DAYS AGO
              <br />
              DEPLOYMENTS SINCE: 382
              <br />
              CURRENT COVERAGE: UNKNOWN
            </div>
          </article>
          <article className="relative overflow-hidden rounded-2xl border border-primary/25 bg-primary/[0.045] p-6 sm:p-8 lg:p-10">
            <div className="absolute right-0 top-0 size-64 rounded-full bg-primary/[0.06] blur-3xl" />
            <div className="relative flex items-center justify-between">
              <h3 className="text-lg font-medium text-foreground">The Defuse way</h3>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                Always current
              </span>
            </div>
            <div className="relative my-7 h-px bg-primary/20" />
            <ul className="relative space-y-5">
              {[
                "Continuous testing on every deploy, 24/7",
                "Validated working exploits with reproduction steps",
                "Less than 1% false positives, not scanner noise",
                "Zero persistent agents to install or maintain",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-foreground/85 sm:text-[15px]"
                >
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <div className="relative mt-8 rounded-xl border border-primary/20 bg-background/45 p-4 font-mono text-[10px] leading-6 text-primary/80">
              LAST ASSESSMENT: 42 SECONDS AGO
              <br />
              DEPLOYMENTS COVERED: EVERY ONE
              <br />
              CURRENT COVERAGE: CONTINUOUS
            </div>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-card/25">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <SectionTag>continuous coverage</SectionTag>
              <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl">
                One autonomous layer. Every attack surface.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Explore all services{" "}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="service-card flex min-h-[310px] flex-col rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/25 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-primary/20 bg-primary/[0.07] text-primary">
                    <service.icon className="size-[19px]" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-medium leading-6 tracking-[-0.025em] text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-background/40 px-2 py-1 font-mono text-[9px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionTag>safe by design</SectionTag>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl">
              Autonomous doesn’t mean unbounded.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Defuse operates inside explicit scopes, short-lived isolated workers, and controlled
              testing policies. You decide what gets tested, when, and how hard.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                "Read-only scoped discovery permissions",
                "Configurable request rates and blocked routes",
                "Isolated workers with short-lived credentials",
                "Reproducible evidence with sensitive data redacted",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-foreground/80"
                >
                  <Check className="mt-1 size-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
            <Link
              to="/security"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Explore the security architecture{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-8">
            <div className="grid-surface pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Execution architecture
              </span>
              <span className="rounded-full border border-primary/20 bg-primary/[0.06] px-2.5 py-1 font-mono text-[9px] text-primary">
                POLICY ENFORCED
              </span>
            </div>
            <div className="relative mt-8 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {[
                { icon: KeyRound, title: "Scoped access", subtitle: "Read-only / allowlisted" },
                { icon: Workflow, title: "Isolated agent", subtitle: "Short-lived worker" },
                { icon: ShieldCheck, title: "Verified proof", subtitle: "Redacted evidence" },
              ].map((node) => (
                <div key={node.title} className="contents">
                  <div className="rounded-xl border border-border bg-background/75 p-4 text-center sm:px-2">
                    <node.icon className="mx-auto size-5 text-primary" strokeWidth={1.5} />
                    <p className="mt-3 text-xs font-medium text-foreground">{node.title}</p>
                    <p className="mt-1 font-mono text-[8px] leading-4 text-muted-foreground">
                      {node.subtitle}
                    </p>
                  </div>
                  {node.title !== "Verified proof" ? (
                    <div className="architecture-line mx-auto h-px w-10 max-sm:rotate-90" />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="relative mt-6 overflow-hidden rounded-xl border border-border bg-background/80">
              <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
                <LockKeyhole className="size-3 text-primary" />
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Active policy
                </span>
              </div>
              <div className="space-y-2.5 p-4 font-mono text-[10px] leading-5">
                <p>
                  <span className="text-primary">scope</span>
                  <span className="text-muted-foreground"> = </span>
                  <span className="text-foreground/75">["staging.acme.dev", "api.acme.dev"]</span>
                </p>
                <p>
                  <span className="text-primary">permissions</span>
                  <span className="text-muted-foreground"> = </span>
                  <span className="text-foreground/75">["read", "probe:safe"]</span>
                </p>
                <p>
                  <span className="text-primary">rate_limit</span>
                  <span className="text-muted-foreground"> = </span>
                  <span className="text-foreground/75">"20 req/s"</span>
                </p>
                <p>
                  <span className="text-primary">destructive_actions</span>
                  <span className="text-muted-foreground"> = </span>
                  <span className="text-critical">false</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/25">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-10 lg:py-28">
          <div>
            <SectionTag>questions, answered</SectionTag>
            <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.045em] text-foreground sm:text-4xl">
              Built for security teams. Clear by default.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Everything you need to know about scope, safety, and where autonomous testing fits in
              your security program.
            </p>
            <Link
              to="/faq"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Read all FAQs{" "}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-sm font-medium text-foreground outline-none transition hover:text-primary focus-visible:text-primary sm:py-6 sm:text-[15px]">
                  {faq.question}
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pb-6 pr-8 text-sm leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="hero-aurora absolute inset-0 rotate-180" />
        <div className="grid-surface absolute inset-0 rotate-180 opacity-30" />
        <div className="relative mx-auto max-w-[900px] px-5 py-24 text-center sm:px-8 lg:py-32">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
            <Fingerprint className="size-6" strokeWidth={1.5} />
          </span>
          <div className="mt-6 flex justify-center">
            <SectionTag>early access</SectionTag>
          </div>
          <h2 className="text-gradient mt-6 text-balance text-4xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
            Ship fast. Stay defused.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Your next deploy can be your next security assessment. Join the teams building that
            future with Defuse.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WaitlistTrigger className="glow-button group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Request early access{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </WaitlistTrigger>
            <Link
              to="/platform"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card/60 px-6 text-sm font-medium text-foreground transition hover:border-foreground/20 hover:bg-card"
            >
              <Code2 className="size-4 text-primary" /> Explore the platform
            </Link>
          </div>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
            Limited private beta · Onboarding by cohort
          </p>
        </div>
      </section>
    </>
  );
}
