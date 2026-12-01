import React, { useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { Sheet } from './ui/sheet';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMobileContact = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-dark/80 bg-primary-deep/95 text-primary-foreground backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-primary-foreground whitespace-nowrap shrink-0 transition-colors hover:text-accent"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Zona 2: Links de navegação concisos em linha única */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-primary-foreground/80 transition-colors duration-150 hover:text-primary-foreground whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação primária única + gatilho do drawer mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden h-10 items-center justify-center rounded-lg bg-gold-gradient px-5 text-sm font-semibold text-accent-foreground shadow-cta-gold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 md:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
          >
            Entrar em contato
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-dark text-primary-foreground transition-colors hover:bg-primary/40 md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Drawer Mobile no padrão shadcn Sheet */}
      <Sheet
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        title={BUSINESS_INFO.brandName}
        description="Atendimento técnico especializado"
      >
        <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleMobileNav(item.href)}
              className="flex min-h-[48px] w-full items-center justify-between border-b border-border-dark/60 px-2 text-left font-display text-lg font-semibold text-primary-foreground transition-colors hover:text-accent"
            >
              <span>{item.label}</span>
              <span className="text-xs font-mono text-accent">→</span>
            </button>
          ))}
        </nav>

        <div className="space-y-3 border-t border-border-dark pt-5">
          <button
            type="button"
            onClick={handleMobileContact}
            className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-gold-gradient px-5 text-sm font-bold text-accent-foreground shadow-cta-gold"
          >
            Entrar em contato
          </button>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-border-dark px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/40"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </Sheet>
    </header>
  );
}
