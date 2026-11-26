import { buildServiceWhatsAppUrl, SERVICES } from "@/lib/constants";

export function ServicesList() {
  return (
    <section id="services" className="flex scroll-mt-6 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-xl tracking-tight text-[var(--foreground)]">
          Услуги
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Выберите направление — обсудим детали в мессенджере.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {SERVICES.map((category) => (
          <div key={category.id} className="flex flex-col gap-2.5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li key={item}>
                  <a
                    href={buildServiceWhatsAppUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Заказать в WhatsApp: ${item}`}
                    className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--foreground)] transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
