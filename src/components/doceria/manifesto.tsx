"use client";

import { RailLines, SectionLabel } from "./shared";

const pillars = [
  {
    k: "Limão Tahiti",
    v: "Comprado fresco e espremido na hora. Casca raspada só na finalização, pra perfumar.",
  },
  {
    k: "Base de bolacha",
    v: "Bolacha amanteigada triturada na manteiga, prensada manualmente em cada copinho.",
  },
  {
    k: "Creme",
    v: "Leite condensado e creme de leite fresco batidos no ponto, sem leite em pó.",
  },
  {
    k: "Refrigeração",
    v: "Vai pra geladeira por 4h pra firmar o ponto certo de cremosidade. Sem pressa.",
  },
];

export function DoceriaManifesto() {
  return (
    <section id="manifesto" className="bg-[var(--c-bg)] py-24">
      <div className="relative mx-auto max-w-[1350px] px-6">
        <RailLines />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionLabel>A receita</SectionLabel>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[var(--c-ink)]">
              É só{" "}
              <span className="italic font-light text-[var(--c-accent)]">
                limão
              </span>
              ,<br />
              bolacha e tempo.
              <br />
              O resto é capricho.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--c-ink)]/70">
              Não tem segredo — tem receita boa e ingrediente de verdade.
              Cada copinho é montado à mão, prensado com calma e
              refrigerado pelo tempo que precisar. Você sente isso na
              primeira colherada.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-[var(--c-border)] bg-[var(--c-border)] sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.k} className="bg-[var(--c-bg)] p-7">
                <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-[var(--c-accent)]">
                  {p.k}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--c-ink)]/80">
                  {p.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
