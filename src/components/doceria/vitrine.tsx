"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { RailLines, SectionLabel, waLink } from "./shared";

type Item = {
  name: string;
  desc: string;
  price: string;
  unitPrice?: string;
  tag?: string;
  image: string;
};

const items: Item[] = [
  {
    name: "Mousse · unidade",
    desc: "Um copinho generoso, cremoso e com base crocante. Ideal pra matar a vontade.",
    price: "R$ 5,00",
    image: "/tortaLimaoMusse/img2.jpeg",
    tag: "Mais pedido",
  },
  {
    name: "Caixa com 4",
    desc: "Quatro copinhos pra dividir (ou não). Embalagem própria para transporte.",
    price: "R$ 20,00",
    unitPrice: "R$ 5,00 / un.",
    image: "/tortaLimaoMusse/img1.jpeg",
  },
  {
    name: "Caixa com 6",
    desc: "Combinação certa pra reunião em casa, café da tarde ou presente.",
    price: "R$ 30,00",
    unitPrice: "R$ 5,00 / un.",
    image: "/tortaLimaoMusse/img3.jpeg",
  },
];

export function DoceriaVitrine() {
  return (
    <section id="produto" className="bg-[var(--c-bg)] py-24">
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines />

        <div>
          <SectionLabel>Escolha o seu</SectionLabel>
          <h2 className="mt-3 max-w-xl text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-tight text-[var(--c-ink)]">
            Uma receita.
            <br />
            Três tamanhos pra te servir.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--c-border)] bg-[var(--c-border)] md:grid-cols-3">
          {items.map((it) => (
            <article
              key={it.name}
              className="group flex flex-col bg-[var(--c-bg)] p-6 transition-colors hover:bg-white"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[var(--c-accent)]/10">
                <Image
                  src={it.image}
                  alt={it.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {it.tag && (
                  <span className="absolute left-3 top-3 rounded-sm bg-[var(--c-ink)] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--c-bg)]">
                    {it.tag}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <h3 className="text-[17px] font-semibold text-[var(--c-ink)]">
                  {it.name}
                </h3>
                <div className="text-right shrink-0">
                  <p className="text-[15px] font-semibold text-[var(--c-ink)]">
                    {it.price}
                  </p>
                  {it.unitPrice && (
                    <p className="text-[11px] text-[var(--c-ink)]/50">
                      {it.unitPrice}
                    </p>
                  )}
                </div>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--c-ink)]/65">
                {it.desc}
              </p>

              <a
                href={waLink(`Olá Naty! Quero pedir: ${it.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border border-[var(--c-ink)] text-[13px] font-semibold text-[var(--c-ink)] transition-colors hover:bg-[var(--c-ink)] hover:text-[var(--c-bg)]"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir este
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
