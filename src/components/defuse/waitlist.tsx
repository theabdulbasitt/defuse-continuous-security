import * as Dialog from "@radix-ui/react-dialog";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Copy, LoaderCircle, Terminal, X } from "lucide-react";
import { createContext, useContext, useId, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { joinWaitlist } from "@/lib/waitlist.functions";
import { waitlistSchema, type WaitlistInput } from "@/lib/waitlist-schema";
import { accessRoles, accessTicketId, accessReferralUrl } from "@/lib/access-pass";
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
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-background/90 backdrop-blur-sm" />
          <Dialog.Content className="access-dialog fixed left-1/2 top-1/2 z-[90] max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm border border-border bg-card outline-none">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <span className="telemetry text-primary">[ DEFUSE / PRIVATE BETA ]</span>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" className="size-7" aria-label="Close waitlist">
                  <X />
                </Button>
              </Dialog.Close>
            </div>
            <div className="p-6 sm:p-8">
              <Dialog.Title className="text-2xl font-medium">Developer access pass</Dialog.Title>
              <Dialog.Description className="mb-6 mt-3 text-sm leading-6 text-muted-foreground">
                For teams building and securing applications. Request a place in the first Defuse
                cohort.
              </Dialog.Description>
              <WaitlistForm />
            </div>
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
    <Button type="button" onClick={openWaitlist} className={className}>
      {children}
    </Button>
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
  const [copyState, setCopyState] = useState("idle");
  const [referral, setReferral] = useState("");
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
      setReferral(accessReferralUrl(window.location.origin, result.queueNumber));
    } catch {
      setError("We couldn't save your place. Please try again in a moment.");
    } finally {
      setPending(false);
    }
  }
  async function copyReferral() {
    try {
      await navigator.clipboard.writeText(referral);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }
  if (success)
    return (
      <div className="access-pass" role="status">
        <div className="pass-top">
          <span className="telemetry">DEFUSE / DEVELOPER ACCESS</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px]">
            <Check className="size-3" />
            RESERVED
          </span>
        </div>
        <div className="pass-body">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] text-muted-foreground">
                PRIVATE BETA · COHORT 01
              </p>
              <h3 className="mt-3 text-2xl font-medium">
                {success.alreadyJoined ? "Your pass is already reserved." : "You're on the list."}
              </h3>
            </div>
            <Terminal className="size-8 shrink-0 text-primary" />
          </div>
          <p className="mt-4 break-all font-mono text-xs text-muted-foreground">
            {email.trim().toLowerCase()}
          </p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="telemetry text-muted-foreground">TICKET ID</p>
              <p className="mt-2 font-mono text-2xl text-primary">
                #{accessTicketId(success.queueNumber)}
              </p>
            </div>
            <div className="text-right">
              <p className="telemetry text-muted-foreground">QUEUE POSITION</p>
              <p className="mt-2 font-mono text-2xl">
                #{String(success.queueNumber).padStart(3, "0")}
              </p>
            </div>
          </div>
          <div className="pass-barcode mt-6" aria-hidden="true" />
        </div>
        <div className="pass-tear">
          <p className="text-xs leading-5 text-muted-foreground">
            We'll email you when your cohort opens.
            <br />
            Bring another builder into the queue.
          </p>
          <Button variant="outline" className="shrink-0" onClick={copyReferral}>
            {copyState === "copied" ? <Check /> : <Copy />}
            {copyState === "copied" ? "Link copied" : "Copy referral link"}
          </Button>
        </div>
        {copyState === "failed" && (
          <label className="block border-t border-border p-4 text-xs text-muted-foreground">
            Copy this referral link
            <input
              aria-label="Referral link"
              readOnly
              value={referral}
              onFocus={(e) => e.target.select()}
              className="mt-2 w-full border border-input bg-background p-2 font-mono text-xs"
            />
          </label>
        )}
      </div>
    );
  return (
    <form
      onSubmit={handleSubmit}
      className={cn("access-form text-left", compact && "access-form-compact")}
      noValidate
    >
      <div className="access-command">
        <Terminal className="size-4 shrink-0 text-primary" />
        <label htmlFor={`${id}-email`} className="sr-only">
          Work email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={254}
          required
          className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground"
        />
        <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-company`} className="telemetry mb-2 block text-muted-foreground">
            COMPANY
          </label>
          <input
            id={`${id}-company`}
            autoComplete="organization"
            placeholder="Company name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            maxLength={100}
            required
            className="access-input"
          />
        </div>
        <div>
          <label htmlFor={`${id}-role`} className="telemetry mb-2 block text-muted-foreground">
            YOUR ROLE
          </label>
          <select
            id={`${id}-role`}
            value={role}
            onChange={(e) => setRole(e.target.value as WaitlistInput["role"])}
            className="access-input"
          >
            {accessRoles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {error && (
        <p className="mt-3 text-sm text-critical" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="mt-4 h-12 w-full rounded-sm">
        {pending ? <LoaderCircle className="animate-spin" /> : null}
        {pending ? "Reserving your pass…" : "Request access"}
        {!pending && <ArrowRight />}
      </Button>
      <p className="mt-3 font-mono text-[10px] leading-5 text-muted-foreground">
        PRIVATE BETA · NO CREDIT CARD · NO SALES SEQUENCE
      </p>
    </form>
  );
}
