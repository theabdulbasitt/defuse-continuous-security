import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/defuse/logo";
import { WaitlistTrigger } from "@/components/defuse/waitlist";
import { Button } from "@/components/ui/button";
const navigation = [
  { label: "Platform", to: "/platform" },
  { label: "Coverage", to: "/services" },
  { label: "Security", to: "/security" },
  { label: "FAQ", to: "/faq" },
] as const;
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="site-width flex h-16 items-center justify-between gap-5">
        <div className="flex items-center gap-8">
          <Logo />
          <div className="header-telemetry hidden xl:block">
            <p className="telemetry text-muted-foreground">
              <span className="mr-2 inline-block size-1.5 bg-primary" />
              ENGINES ONLINE // 0 FALSE POSITIVES
            </p>
            <p className="mt-1 pl-3.5 font-mono text-[8px] text-muted-foreground">
              EXAMPLE ENGINE TRACE · PRIVATE BETA
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <WaitlistTrigger className="hidden rounded-sm md:inline-flex">
          Request access
          <ArrowUpRight />
        </WaitlistTrigger>
        <Button
          variant="outline"
          size="icon"
          className="md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav
          className="border-t border-border bg-background px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm text-muted-foreground"
            >
              {item.label}
            </Link>
          ))}
          <WaitlistTrigger className="mt-3 w-full rounded-sm">
            Request access
            <ArrowUpRight />
          </WaitlistTrigger>
        </nav>
      )}
    </header>
  );
}
