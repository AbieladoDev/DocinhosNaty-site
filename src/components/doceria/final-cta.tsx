"use client";

import { MessageCircle, Instagram } from "lucide-react";
import { RailLines, waLink } from "./shared";

export function DoceriaFinalCTA() {
  return (
    <section className="bg-[var(--c-ink)] py-28 text-[var(--c-bg)]">
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines color="bg-white/10" />

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--c-accent)]">
              Bateu vontade?
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.05] tracking-tight">
              Manda uma mensagem.
              <br />
              <span className="italic font-light text-[var(--c-accent)]">
                Seu mousse sai agora.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-sm bg-[#25D366] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#1fb955]"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir no WhatsApp
            </a>
            <a
              href="#"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-sm border border-white/20 px-8 text-[15px] font-semibold text-[var(--c-bg)] transition-colors hover:bg-white/5"
            >
              <Instagram className="h-5 w-5" />
              Acompanhar no Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
