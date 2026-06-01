"use client";

import { Star } from "lucide-react";
import { RailLines, SectionLabel } from "./shared";

const reviews = [
  {
    name: "Marina, 31",
    role: "Pediu caixa com 6",
    text: "Cremosíssimo. A bolacha por cima dá uma textura que faz toda a diferença. Já virou padrão lá em casa.",
  },
  {
    name: "Rafa",
    role: "Café da tarde em família",
    text: "O equilíbrio do azedinho com o doce é perfeito. Pedi uma caixa, sumiu em vinte minutos.",
  },
  {
    name: "Ju",
    role: "Pediu pelo WhatsApp",
    text: "Atendimento da Naty é uma graça, e o mousse chegou geladinho, na temperatura certa. Recomendo de olhos fechados.",
  },
];

export function DoceriaTestimonials() {
  return (
    <section
      id="depoimentos"
      className="border-y border-[var(--c-border)] bg-white py-24"
    >
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines />

        <div className="max-w-2xl">
          <SectionLabel>Quem provou</SectionLabel>
          <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-tight text-[var(--c-ink)]">
            Quem prova, volta. E pede de novo.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--c-border)] bg-[var(--c-border)] md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col bg-white p-8">
              <div className="flex gap-0.5 text-[var(--c-accent)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-[var(--c-ink)]/80">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-[var(--c-border)] pt-4">
                <p className="text-[14px] font-semibold text-[var(--c-ink)]">
                  {r.name}
                </p>
                <p className="text-[12px] text-[var(--c-ink)]/55">{r.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
