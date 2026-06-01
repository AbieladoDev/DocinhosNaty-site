"use client";

import { MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "5551982477002";
export const WHATSAPP_DEFAULT_MSG =
  "Olá Naty! Vim pelo site e quero pedir o mousse de limão.";

export function waLink(msg: string = WHATSAPP_DEFAULT_MSG) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export function RailLines({ color = "bg-[var(--c-border)]" }: { color?: string }) {
  return (
    <>
      <div
        className={`pointer-events-none absolute top-0 bottom-0 left-0 w-px ${color}`}
      />
      <div
        className={`pointer-events-none absolute top-0 bottom-0 right-0 w-px ${color}`}
      />
    </>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--c-muted)]">
      {children}
    </p>
  );
}

export function WhatsAppFAB() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Pedir no WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-sm bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-transform hover:scale-[1.04]"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
    </a>
  );
}
