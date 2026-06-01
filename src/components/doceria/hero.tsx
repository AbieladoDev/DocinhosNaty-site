"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SectionLabel, waLink } from "./shared";

export function DoceriaHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--c-bg)]">
      <div className="relative mx-auto max-w-[1350px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-center px-6 py-20 lg:py-32 lg:pr-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SectionLabel>Feito hoje · Entrega no mesmo dia</SectionLabel>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] font-semibold leading-[1.05] tracking-tight text-[var(--c-ink)]"
            >
              Mousse de{" "}
              <span className="italic font-light text-[var(--c-accent)]">
                limão
              </span>
              ,<br />
              do jeito que
              <br />
              a gente faz em casa.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--c-ink)]/70"
            >
              Cremoso, levemente azedinho, com base crocante de bolacha
              amanteigada. Sem conservante, sem corante — feito no dia em
              que você pede.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={waLink("Olá Naty! Quero pedir o mousse de limão.")}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-sm bg-[var(--c-ink)] px-6 text-[14px] font-semibold text-[var(--c-bg)] transition-colors hover:bg-[var(--c-ink)]/90"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir no WhatsApp
              </a>
              <a
                href="#produto"
                className="group inline-flex h-12 items-center gap-2 rounded-sm border border-[var(--c-border)] bg-white/60 px-6 text-[14px] font-semibold text-[var(--c-ink)] transition-colors hover:bg-white"
              >
                Conhecer o mousse
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <div className="mt-10 flex items-center gap-6 text-[12px] text-[var(--c-ink)]/60">
              <Stat n="100%" l="artesanal" />
              <span className="h-6 w-px bg-[var(--c-border)]" />
              <Stat n="0" l="conservante" />
              <span className="h-6 w-px bg-[var(--c-border)]" />
              <Stat n="24h" l="entrega" />
            </div>
          </div>

          <div className="relative bg-gradient-to-br from-[var(--c-accent)]/12 via-[var(--c-bg)] to-[var(--c-accent)]/5 p-6 lg:p-10">
            <div className="grid h-full min-h-[460px] grid-cols-3 grid-rows-3 gap-3 lg:gap-4">
              <div className="relative col-span-2 row-span-3 overflow-hidden rounded-sm">
                <Image
                  src="/tortaLimaoMusse/img2.jpeg"
                  alt="Mousse de limão com bolacha amanteigada"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-1 row-span-2 overflow-hidden rounded-sm">
                <Image
                  src="/tortaLimaoMusse/img3.jpeg"
                  alt="Mousse de limão visto de cima"
                  fill
                  sizes="(min-width: 1024px) 20vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative col-span-1 row-span-1 overflow-hidden rounded-sm">
                <Image
                  src="/tortaLimaoMusse/img1.jpeg"
                  alt="Dois copinhos de mousse de limão"
                  fill
                  sizes="(min-width: 1024px) 20vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[16px] font-semibold text-[var(--c-ink)]">{n}</span>
      <span className="text-[11px] uppercase tracking-wider text-[var(--c-ink)]/55">
        {l}
      </span>
    </div>
  );
}
