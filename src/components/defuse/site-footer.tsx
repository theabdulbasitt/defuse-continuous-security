import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/defuse/logo";
import { WaitlistTrigger } from "@/components/defuse/waitlist";
export function SiteFooter() {
  return (
    <footer className="section-band band-blue border-t border-border">
      <div className="site-width py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              Offensive security. Engineering evidence.
              <br />A tighter loop between deploy and defense.
            </p>
            <p className="telemetry mt-6 text-primary">[ PRIVATE BETA / COHORT 01 ]</p>
          </div>
          <div>
            <h2 className="telemetry text-muted-foreground">PLATFORM</h2>
            <div className="footer-links">
              <Link to="/platform">Exploit validation</Link>
              <Link to="/services">Attack surface coverage</Link>
              <Link to="/faq">Early access FAQ</Link>
            </div>
          </div>
          <div>
            <h2 className="telemetry text-muted-foreground">DOCUMENTATION</h2>
            <div className="footer-links">
              <Link to="/platform">Engine overview</Link>
              <Link to="/security">Scoping & execution</Link>
              <Link to="/security">Evidence handling</Link>
            </div>
          </div>
          <div>
            <h2 className="telemetry text-muted-foreground">SECURITY COMMITMENTS</h2>
            <div className="mt-5 space-y-3 text-xs text-muted-foreground">
              <p>Explicit scope. Bounded execution.</p>
              <p>Short-lived credentials.</p>
              <p>Redacted evidence.</p>
            </div>
            <WaitlistTrigger className="mt-5 h-auto justify-start bg-transparent p-0 text-xs text-primary shadow-none hover:bg-transparent">
              Request access
              <ArrowUpRight />
            </WaitlistTrigger>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[9px] text-muted-foreground">
          <p>© 2026 DEFUSE SECURITY</p>
          <p>
            ENGINE TRACE <span className="text-primary">●</span> ONLINE{" "}
            <span className="mx-2">/</span> SURFACE RECON <span className="text-primary">●</span>{" "}
            READY
          </p>
          <p>DESIGNED FOR THE ADVERSARIAL EDGE.</p>
        </div>
      </div>
    </footer>
  );
}
