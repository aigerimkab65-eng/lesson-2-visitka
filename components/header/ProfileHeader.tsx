import { BRAND } from "@/lib/constants";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function ProfileHeader() {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-2xl font-semibold tracking-tight text-[var(--accent)]"
          aria-hidden
        >
          {BRAND.initials}
        </div>
        <ThemeToggle />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-[1.85rem] leading-tight tracking-tight text-[var(--foreground)]">
            {BRAND.name}
          </h1>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
            {BRAND.role}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
          {BRAND.status}
        </span>

        <div className="flex flex-col gap-2 text-[0.95rem] leading-relaxed text-[var(--muted)]">
          <p>{BRAND.offer}</p>
          <p>{BRAND.audience}</p>
        </div>
      </div>
    </header>
  );
}
