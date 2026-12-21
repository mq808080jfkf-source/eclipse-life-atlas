import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id="eclipse-corona" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--violet)" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="17" fill="url(#eclipse-corona)" />
      <circle cx="26.2" cy="22.3" r="15.6" fill="var(--background)" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      dir="ltr"
      className={cn("font-display text-lg font-semibold tracking-[0.32em] text-foreground", className)}
    >
      ECLIPSE
    </span>
  );
}
