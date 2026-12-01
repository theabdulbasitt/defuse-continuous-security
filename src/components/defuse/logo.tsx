import { Link } from "@tanstack/react-router";
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label="Defuse home"
    >
      <svg viewBox="0 0 28 28" fill="none" className="size-7 text-primary" aria-hidden="true">
        <path d="M4 4h10l10 10-10 10H4V4Z" fill="currentColor" />
        <path d="M9 9h4l5 5-5 5H9V9Z" className="logo-cutout" />
        <path d="M1 7v14M27 9v10" stroke="currentColor" />
      </svg>
      <span className="text-[23px] font-semibold text-foreground">defuse</span>
    </Link>
  );
}
