"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "./shared";

const links = [
  { href: "#produto", label: "O mousse" },
  { href: "#pedir", label: "Como pedir" },
  { href: "#manifesto", label: "A receita" },
  { href: "#depoimentos", label: "Depoimentos" },
];

export function DoceriaNav() {
  return (
    <header className="sticky top-0 z-40 bg-[var(--c-bg)]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1350px] items-center justify-between px-6">
        <a href="#" className="flex items-baseline gap-1.5">
          <span className="text-[20px] font-semibold tracking-tight text-[var(--c-ink)]">
            Docinhos
          </span>
          <span className="text-[20px] font-light italic text-[var(--c-accent)]">
            da Naty
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] text-[var(--c-ink)]/70 transition-colors hover:text-[var(--c-ink)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-sm bg-[var(--c-ink)] px-4 text-[13px] font-semibold text-[var(--c-bg)] transition-colors hover:bg-[var(--c-ink)]/90"
        >
          <MessageCircle className="h-4 w-4" />
          Pedir agora
        </a>
      </div>
    </header>
  );
}
