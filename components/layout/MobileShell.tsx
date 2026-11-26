import type { ReactNode } from "react";

export function MobileShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-backdrop flex min-h-full w-full justify-center px-4 py-6 sm:py-10">
      <div className="visitka-shell flex w-full max-w-[440px] flex-col gap-6 rounded-[28px] border border-[var(--border)] bg-[var(--shell)] p-5 shadow-[var(--shell-shadow)] sm:p-6">
        {children}
      </div>
    </div>
  );
}
