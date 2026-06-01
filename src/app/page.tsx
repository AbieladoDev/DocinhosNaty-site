"use client";

import { DoceriaNav } from "@/components/doceria/nav";
import { DoceriaHero } from "@/components/doceria/hero";
import { DoceriaMarquee } from "@/components/doceria/marquee";
import { DoceriaVitrine } from "@/components/doceria/vitrine";
import { DoceriaHowToOrder } from "@/components/doceria/how-to-order";
import { DoceriaManifesto } from "@/components/doceria/manifesto";
import { DoceriaTestimonials } from "@/components/doceria/testimonials";
import { DoceriaFinalCTA } from "@/components/doceria/final-cta";
import { DoceriaFooter } from "@/components/doceria/footer";
import { WhatsAppFAB } from "@/components/doceria/shared";

export default function Home() {
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[--c-bg] text-[--c-ink]"
      style={
        {
          // Paleta — troque aqui quando vier a identidade da marca
          "--c-bg": "#F3F6FB",
          "--c-ink": "#1F2D44",
          "--c-accent": "#6B8DB8",
          "--c-muted": "#7A8AA0",
          "--c-border": "#E5EBF3",
        } as React.CSSProperties
      }
    >
      <DoceriaNav />
      <DoceriaHero />
      <DoceriaMarquee />
      <DoceriaVitrine />
      <DoceriaHowToOrder />
      <DoceriaManifesto />
      <DoceriaTestimonials />
      <DoceriaFinalCTA />
      <DoceriaFooter />
      <WhatsAppFAB />
    </div>
  );
}
