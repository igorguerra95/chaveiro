import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import type { ContactServiceOption, ServiceCategory } from '../types';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ui/ResilientImage';

interface ServicesSectionProps {
  onSelectServiceContact: (service: ContactServiceOption) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'automotivo', label: 'Automotivo' },
  { id: 'cofres', label: 'Cofres' },
];

export function ServicesSection({ onSelectServiceContact }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('todos');

  const visibleServices =
    activeFilter === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.id === activeFilter);

  return (
    <section id="servicos" className="border-t border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial Assimétrico */}
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-accent-accessible sm:text-sm">
                01. Especialidades Técnicas
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
                Engenharia de acesso para cada cenário crítico
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-muted-foreground">
                Cada chamado recebe ferramental dedicado e leitura técnica do cilindro ou sistema
                eletrônico, eliminando tentativas improvisadas e prejuízos estruturais.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Controles de Filtro Interativos */}
        <div
          role="tablist"
          aria-label="Filtrar especialidades"
          className="mt-10 inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-surface p-1"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid Assimétrico (12 colunas) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleServices.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
              className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-card-premium transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated-premium ${
                activeFilter === 'todos' ? service.colSpanClass : 'lg:col-span-12'
              }`}
            >
              <div
                className={`relative overflow-hidden bg-primary-deep ${
                  activeFilter === 'todos'
                    ? 'aspect-[16/10]'
                    : 'aspect-[16/8] max-h-[360px]'
                }`}
              >
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.categoryLabel}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent-accessible">
                    <span className="font-mono tabular-nums">{service.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {service.description}
                  </p>

                  {/* Metadados em texto limpo sem pills */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border pt-4 text-xs font-medium text-foreground/80">
                    {service.highlights.map((item, idx) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {idx < service.highlights.length - 1 && (
                          <span aria-hidden="true" className="text-accent-accessible">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectServiceContact(service.contactOption)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-deep whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Entrar em contato</span>
                    <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Card 04: Protocolo de Atendimento Emergencial (Superfície Azul Marinho) */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-border-dark bg-primary-deep bg-navy-gradient p-6 text-primary-foreground shadow-card-premium sm:p-8 ${
              activeFilter === 'todos' ? 'lg:col-span-7' : 'lg:col-span-12'
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grain-overlay"
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-xs font-semibold text-accent">
                <span className="font-mono tabular-nums">04.</span>
                <span aria-hidden="true">·</span>
                <span>Protocolo Operacional</span>
              </div>

              <h3 className="mt-3 max-w-xl font-display text-2xl font-bold leading-tight tracking-tight text-primary-foreground sm:text-3xl">
                Diagnóstico imediato, unidade móvel e execução limpa
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Em situações de porta trancada ou perda total de chaves, cada etapa segue um padrão
                rigoroso de verificação e segurança patrimonial.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border-dark pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs font-semibold text-accent">Etapa 01</p>
                  <p className="mt-1.5 font-display text-base font-semibold text-primary-foreground">
                    Identificação técnica
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
                    Avaliamos o modelo da fechadura, veículo ou cofre antes da saída da viatura.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-accent">Etapa 02</p>
                  <p className="mt-1.5 font-display text-base font-semibold text-primary-foreground">
                    Despacho equipado
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
                    Técnico segue com máquina CNC, programador OBD e cilindros lacrados.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs font-semibold text-accent">Etapa 03</p>
                  <p className="mt-1.5 font-display text-base font-semibold text-primary-foreground">
                    Entrega validada
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-primary-foreground/75">
                    Testes de giro, travamento e garantia documentada no encerramento.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-dark pt-6">
              <p className="text-xs text-primary-foreground/75 sm:text-sm">
                Precisa de prioridade imediata no local?
              </p>
              <button
                type="button"
                onClick={() => onSelectServiceContact('Emergência Geral')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-gradient px-6 py-2.5 text-sm font-bold text-accent-foreground shadow-cta-gold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
