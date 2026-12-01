import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/defuse/logo";
import { WaitlistTrigger } from "@/components/defuse/waitlist";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/35">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] lg:gap-20">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              Autonomous security for teams that refuse to choose between shipping fast and staying
              safe.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              All agents operational
            </div>
          </div>
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Explore
            </h2>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm">
              <Link to="/platform" className="text-foreground/75 transition hover:text-primary">
                Platform
              </Link>
              <Link to="/services" className="text-foreground/75 transition hover:text-primary">
                Services
              </Link>
              <Link to="/security" className="text-foreground/75 transition hover:text-primary">
                Security architecture
              </Link>
              <Link to="/faq" className="text-foreground/75 transition hover:text-primary">
                FAQ
              </Link>
            </div>
          </div>
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Early access
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Be first to put autonomous validation on every release.
            </p>
            <WaitlistTrigger className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
              Join the waitlist
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </WaitlistTrigger>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Defuse Security</p>
          <p>Continuous coverage. Verified outcomes.</p>
        </div>
      </div>
    </footer>
  );
}
