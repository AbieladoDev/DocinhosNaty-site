"use client";

const items = [
  "Limão Tahiti fresco",
  "Bolacha amanteigada",
  "Leite condensado",
  "Creme de leite fresco",
  "Sem corante",
  "Sem conservante",
  "Feito no dia",
  "Servido gelado",
];

export function DoceriaMarquee() {
  const row = [...items, ...items];
  return (
    <section
      aria-label="Ingredientes"
      className="overflow-hidden border-y border-[var(--c-border)] bg-[var(--c-bg)]"
    >
      <div className="flex animate-[marquee_40s_linear_infinite] gap-12 whitespace-nowrap py-5">
        {row.map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-12 text-[15px] uppercase tracking-[0.18em] text-[var(--c-ink)]/60"
          >
            <span>{it}</span>
            <span className="text-[var(--c-accent)]">✦</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
