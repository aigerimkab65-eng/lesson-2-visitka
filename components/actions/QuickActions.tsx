import { LayoutGrid, MessageCircle, Send } from "lucide-react";
import {
  CONTACTS,
  WHATSAPP_QUICK_URL,
} from "@/lib/constants";

const linkBase =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export function QuickActions() {
  return (
    <section aria-label="Быстрые действия" className="flex flex-col gap-3">
      <a
        href={WHATSAPP_QUICK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkBase} bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-95`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        WhatsApp
      </a>

      <a
        href={CONTACTS.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkBase} border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]`}
      >
        <Send className="h-4 w-4" aria-hidden />
        Telegram
      </a>

      <a
        href="#services"
        className={`${linkBase} border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-muted)]`}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden />
        Портфолио / Каталог
      </a>
    </section>
  );
}
