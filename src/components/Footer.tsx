import React from 'react';
import { BUSINESS_INFO } from '../data/content';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-primary-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-border-dark pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display text-xl font-bold tracking-tight text-primary-foreground"
            >
              {BUSINESS_INFO.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              Atendimento técnico especializado em aberturas não destrutivas, chaves codificadas
              automotivas e cofres de alta segurança.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-accent">Navegação</h3>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#inicio" className="transition-colors hover:text-primary-foreground">
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="transition-colors hover:text-primary-foreground">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition-colors hover:text-primary-foreground">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contato" className="transition-colors hover:text-primary-foreground">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-accent">Contato</h3>
            <ul className="mt-3 space-y-2 text-sm text-primary-foreground/80">
              <li>Endereço: {BUSINESS_INFO.address}</li>
              <li>
                Telefone:{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono tabular-nums transition-colors hover:text-primary-foreground"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>Horário: {BUSINESS_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS_INFO.brandName}. Todos os direitos reservados.
          </p>
          <p>Atendimento técnico residencial, automotivo e cofres.</p>
        </div>
      </div>
    </footer>
  );
}
