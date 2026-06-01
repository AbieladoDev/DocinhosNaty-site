"use client";

import { Instagram, MessageCircle, Mail } from "lucide-react";
import { RailLines, waLink } from "./shared";

export function DoceriaFooter() {
  return (
    <footer className="bg-[var(--c-bg)] py-14">
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines />

        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#" className="flex items-baseline gap-1.5">
              <span className="text-[22px] font-semibold tracking-tight text-[var(--c-ink)]">
                Docinhos
              </span>
              <span className="text-[22px] font-light italic text-[var(--c-accent)]">
                da Naty
              </span>
            </a>
            <p className="mt-4 text-[14px] leading-relaxed text-[var(--c-ink)]/60">
              Mousse de limão artesanal, cremoso e feito no dia. Encomendas
              pelo WhatsApp — unidade, caixas ou para festas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-[14px] sm:grid-cols-3">
            <FooterCol
              title="Navegar"
              items={[
                ["O mousse", "#produto"],
                ["Como pedir", "#pedir"],
                ["A receita", "#manifesto"],
                ["Depoimentos", "#depoimentos"],
              ]}
            />
            <FooterCol
              title="Contato"
              items={[
                ["WhatsApp", waLink()],
                ["contato@docinhosnaty.com", "mailto:contato@docinhosnaty.com"],
              ]}
            />
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--c-ink)]/50">
                Redes
              </p>
              <div className="mt-4 flex gap-2">
                <Social href="#" icon={Instagram} label="Instagram" />
                <Social href={waLink()} icon={MessageCircle} label="WhatsApp" />
                <Social
                  href="mailto:contato@docinhosnaty.com"
                  icon={Mail}
                  label="E-mail"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--c-border)] pt-6 text-[12px] text-[var(--c-ink)]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Docinhos da Naty. Todos os direitos reservados.</p>
          <p>Feito com limão de verdade.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--c-ink)]/50">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-[var(--c-ink)]/75 transition-colors hover:text-[var(--c-ink)]"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="grid h-10 w-10 place-items-center rounded-sm border border-[var(--c-border)] text-[var(--c-ink)]/70 transition-colors hover:border-[var(--c-ink)] hover:text-[var(--c-ink)]"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
