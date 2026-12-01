import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';

export function WhatsAppButton() {
  return (
    <a
      href={BUSINESS_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Atendimento via WhatsApp ${BUSINESS_INFO.phoneDisplay}`}
      title={`Chamar no WhatsApp ${BUSINESS_INFO.phoneDisplay}`}
      className="group fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-elevated-premium transition-transform duration-150 hover:scale-105 focus-visible:ring-2 focus-visible:ring-accent sm:right-6 sm:bottom-6"
    >
      {/* Pulse discreto solicitado para destaque do canal urgente */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-whatsapp/50 animate-ping opacity-40"
      />
      <MessageCircle className="relative h-5 w-5" aria-hidden="true" />
    </a>
  );
}
