import * as Dialog from "@radix-ui/react-dialog";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle, X } from "lucide-react";
import { createContext, useContext, useId, useState, type FormEvent, type ReactNode } from "react";

import { joinWaitlist } from "@/lib/waitlist.functions";
import { waitlistSchema, type WaitlistInput } from "@/lib/waitlist-schema";
import { cn } from "@/lib/utils";

const WaitlistContext = createContext<{ openWaitlist: () => void } | null>(null);

export function useWaitlist() {
  const context = useContext(WaitlistContext);
  if (!context) throw new Error("useWaitlist must be used inside WaitlistProvider");
  return context;
}

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <WaitlistContext.Provider value={{ openWaitlist: () => setOpen(true) }}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-background/85 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[90] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:p-8">
            <Dialog.Close
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Close waitlist"
            >
              <X className="size-4" />
            </Dialog.Close>
            <div className="mb-6 pr-8">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                [ private beta ]
              </p>
              <Dialog.Title className="text-2xl font-medium tracking-[-0.035em] text-foreground">
                Get early access to Defuse
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                Join the first cohort of teams moving from point-in-time pentests to continuous
                validation.
              </Dialog.Description>
            </div>
            <WaitlistForm />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </WaitlistContext.Provider>
  );
}

export function WaitlistTrigger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openWaitlist } = useWaitlist();
  return (
    <button type="button" onClick={openWaitlist} className={className}>
      {children}
    </button>
  );
}

type Success = { queueNumber: number; alreadyJoined: boolean };

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const join = useServerFn(joinWaitlist);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState<WaitlistInput["role"]>("security");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<Success | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const parsed = waitlistSchema.safeParse({ email, company, role, website });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setPending(true);
    try {
      const result = await join({ data: parsed.data });
      setSuccess(result);
    } catch {
      setError("We couldn't save your place. Please try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div
        className="rounded-xl border border-primary/25 bg-primary/[0.06] p-5 text-left"
        role="status"
      >
        <div className="flex items-start gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <Check className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-medium tracking-tight text-foreground">
              {success.alreadyJoined ? "Your place is already saved." : "You're on the list."}
            </h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              We’ll reach out as early-access cohorts open. Your queue position is
            </p>
            <p className="mt-4 font-mono text-3xl tracking-[-0.05em] text-primary">
              #{String(success.queueNumber).padStart(3, "0")}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-lg border border-input bg-background/70 px-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 hover:border-muted-foreground/30 focus:border-primary/60 focus:ring-2 focus:ring-primary/10";

  return (
    <form onSubmit={handleSubmit} className="text-left" noValidate>
      <div className={cn("grid gap-3", compact ? "sm:grid-cols-2" : "sm:grid-cols-2")}>
        <div>
          <label
            htmlFor={`${id}-email`}
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
          >
            Work email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
            maxLength={254}
            required
          />
        </div>
        <div>
          <label
            htmlFor={`${id}-company`}
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
          >
            Company
          </label>
          <input
            id={`${id}-company`}
            type="text"
            autoComplete="organization"
            placeholder="Acme, Inc."
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className={inputClass}
            maxLength={100}
            required
          />
        </div>
      </div>
      <div
        className={cn(
          "mt-3 grid gap-3",
          compact ? "sm:grid-cols-[1fr_auto]" : "sm:grid-cols-[1fr_auto]",
        )}
      >
        <div>
          <label
            htmlFor={`${id}-role`}
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
          >
            Your role
          </label>
          <select
            id={`${id}-role`}
            value={role}
            onChange={(event) => setRole(event.target.value as WaitlistInput["role"])}
            className={cn(inputClass, "appearance-none bg-card")}
          >
            <option value="security">Security / AppSec</option>
            <option value="engineering">Engineering / DevOps</option>
            <option value="founder">Founder / Executive</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={pending}
            className="glow-button inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
            {pending ? "Saving your place" : "Join waitlist"}
            {!pending ? <ArrowRight className="size-4" /> : null}
          </button>
        </div>
      </div>
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {error ? (
        <p className="mt-3 text-sm text-critical" role="alert">
          {error}
        </p>
      ) : null}
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        Private beta updates only. No spam, no credit card, no commitment.
      </p>
    </form>
  );
}
