import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/defuse/logo";
import { WaitlistTrigger } from "@/components/defuse/waitlist";

const navigation = [
  { label: "Platform", to: "/platform" },
  { label: "Services", to: "/services" },
  { label: "Security", to: "/security" },
  { label: "FAQ", to: "/faq" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <WaitlistTrigger className="group inline-flex h-9 items-center gap-2 rounded-lg border border-primary/25 bg-primary/10 px-4 text-[13px] font-medium text-primary transition hover:border-primary/45 hover:bg-primary/15">
            Request early access
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </WaitlistTrigger>
        </div>
        <button
          type="button"
          className="grid size-9 place-items-center rounded-lg border border-border text-foreground md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>
      {menuOpen ? (
        <div className="border-t border-border bg-background px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <WaitlistTrigger className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">
              Request early access <ArrowUpRight className="size-4" />
            </WaitlistTrigger>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
