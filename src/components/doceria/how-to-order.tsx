"use client";

import { MessageCircle, Package, Truck } from "lucide-react";
import { RailLines, SectionLabel, waLink } from "./shared";

const steps = [
  {
    n: "01",
    icon: MessageCircle,
    title: "Você fala com a gente",
    desc: "Manda mensagem no WhatsApp dizendo o que quer, quantos e para quando.",
  },
  {
    n: "02",
    icon: Package,
    title: "A gente confeita",
    desc: "Tudo é feito sob encomenda no dia. Você acompanha pelas fotos.",
  },
  {
    n: "03",
    icon: Truck,
    title: "Chega quentinho",
    desc: "Retirada na loja ou entrega na região com embalagem própria.",
  },
];

export function DoceriaHowToOrder() {
  return (
    <section id="pedir" className="border-y border-[var(--c-border)] bg-white py-24">
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines />

        <div className="max-w-2xl">
          <SectionLabel>Como pedir</SectionLabel>
          <h2 className="mt-3 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-tight text-[var(--c-ink)]">
            Três passos. Nenhum app pra baixar.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--c-border)] bg-[var(--c-border)] md:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, desc }) => (
            <div key={n} className="bg-white p-8">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-mono tracking-widest text-[var(--c-ink)]/40">
                  {n}
                </span>
                <Icon className="h-5 w-5 text-[var(--c-accent)]" />
              </div>
              <h3 className="mt-8 text-[20px] font-semibold text-[var(--c-ink)]">
                {title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--c-ink)]/65">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-sm bg-[var(--c-ink)] px-6 text-[14px] font-semibold text-[var(--c-bg)] transition-colors hover:bg-[var(--c-ink)]/90"
          >
            <MessageCircle className="h-4 w-4" />
            Começar meu pedido
          </a>
        </div>
      </div>
    </section>
  );
}
