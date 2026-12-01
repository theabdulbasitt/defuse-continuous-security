import {
  Check,
  CheckCircle2,
  Clipboard,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const phases = [
  "Mapping authentication surface",
  "Testing session boundaries",
  "Confirming identity bypass",
  "Writing reproducible proof",
];

const proof = `GET /api/v2/auth/verify?session=invalid
Host: staging.example.com

HTTP/2 200 OK
{"user":{"id":"usr_1042","role":"admin"}}`;

export function AgentDemo() {
  const [runId, setRunId] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setStep(0);
    setRunning(true);
    const interval = window.setInterval(() => {
      setStep((current) => {
        if (current >= phases.length) {
          window.clearInterval(interval);
          setRunning(false);
          return current;
        }
        return current + 1;
      });
    }, 620);

    return () => window.clearInterval(interval);
  }, [runId]);

  async function copyProof() {
    await navigator.clipboard.writeText(proof);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
      <div className="absolute -inset-10 -z-10 rounded-full bg-primary/[0.06] blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-card/95 shadow-2xl shadow-background backdrop-blur-xl">
        <div className="flex h-12 items-center justify-between border-b border-border px-4">
          <div className="flex items-center gap-2.5">
            <Terminal className="size-3.5 text-primary" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/80">
              Live agent trace
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className={cn("size-1.5 rounded-full bg-primary", running && "animate-pulse")} />
            {running ? "Probing" : "Validated"}
          </div>
        </div>

        <div className="grid border-b border-border sm:grid-cols-[0.86fr_1.14fr]">
          <div className="border-b border-border p-4 sm:border-b-0 sm:border-r">
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Execution plan
            </p>
            <ol className="space-y-3.5">
              {phases.map((phase, index) => {
                const complete = step > index;
                const active = step === index;
                return (
                  <li key={phase} className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "grid size-4 shrink-0 place-items-center rounded-full border font-mono text-[8px]",
                        complete
                          ? "border-primary/40 bg-primary/15 text-primary"
                          : active
                            ? "border-primary/60 text-primary"
                            : "border-border text-muted-foreground",
                      )}
                    >
                      {complete ? <Check className="size-2.5" /> : index + 1}
                    </span>
                    <span
                      className={cn(
                        "text-[11px] leading-4",
                        complete || active ? "text-foreground/85" : "text-muted-foreground",
                      )}
                    >
                      {phase}
                    </span>
                  </li>
                );
              })}
            </ol>
            <button
              type="button"
              onClick={() => setRunId((value) => value + 1)}
              className="mt-5 inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground transition hover:border-primary/30 hover:text-primary"
            >
              {running ? <Play className="size-3" /> : <RotateCcw className="size-3" />}
              {running ? "Restart probe" : "Replay probe"}
            </button>
          </div>

          <div className="relative min-h-[258px] p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-critical/25 bg-critical/10 px-2 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-critical">
                <ShieldAlert className="size-3" /> Critical · 9.1
              </span>
              <span className="font-mono text-[9px] text-muted-foreground">CWE-287</span>
            </div>
            <h3 className="mt-4 text-sm font-medium leading-5 text-foreground">
              Authentication bypass through unverified session state
            </h3>
            <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
              A forged session parameter returns a privileged identity without cryptographic
              verification.
            </p>
            <div
              className={cn(
                "mt-4 flex items-center gap-2 rounded-md border px-2.5 py-2 transition-colors",
                step >= phases.length
                  ? "border-primary/25 bg-primary/[0.06] text-primary"
                  : "border-border bg-background/40 text-muted-foreground",
              )}
            >
              <CheckCircle2 className="size-3.5" />
              <span className="font-mono text-[9px] uppercase tracking-[0.1em]">
                {step >= phases.length
                  ? "Exploit independently validated"
                  : "Validating technical proof…"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-background/65">
          <div className="flex items-center justify-between px-4 pb-2 pt-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Reproduction / proof
            </span>
            <button
              type="button"
              onClick={copyProof}
              className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground transition hover:text-primary"
              aria-label="Copy reproduction proof"
            >
              {copied ? <Check className="size-3" /> : <Clipboard className="size-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto px-4 pb-4 font-mono text-[10px] leading-[1.75] text-foreground/65">
            <code>{proof}</code>
          </pre>
        </div>
      </div>
      <div className="absolute -bottom-4 left-6 right-6 -z-10 h-8 rounded-full bg-primary/10 blur-2xl" />
    </div>
  );
}
