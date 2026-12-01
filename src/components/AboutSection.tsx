import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ARRIVAL_SLAS, CLIENT_PROOF, WORKSHOP_MEDIA } from '../data/content';
import { Reveal } from './MotionPrimitives';
import { ResilientImage } from './ui/ResilientImage';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="sobre" className="border-t border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Esquerda: Posicionamento e Tempos de Chegada */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-wide text-accent-accessible sm:text-sm">
                02. Precisão e Tempo de Chegada
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
                Oficina móvel completa. Chegada cronometrada.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Quando um acesso trava, esperar horas por um atendimento sem preparo expõe seu
                imóvel ou veículo. Operamos com bancada móvel computadorizada e estoque de cilindros
                de alta segurança para concluir a intervenção na primeira visita.
              </p>
            </Reveal>

            {/* Tabela limpa de Tempos de Chegada e Execução */}
            <Reveal delay={0.1}>
              <div className="mt-8 overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-card-premium">
                <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
                  <span className="font-display text-sm font-bold text-foreground">
                    Padrão de resposta e execução
                  </span>
                  <span className="font-mono text-xs font-semibold text-accent-accessible">
                    Média operacional
                  </span>
                </div>

                <div className="divide-y divide-border">
                  {ARRIVAL_SLAS.map((sla) => (
                    <div
                      key={sla.stage}
                      className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center sm:px-6"
                    >
                      <div className="max-w-sm">
                        <p className="text-sm font-semibold text-foreground">{sla.stage}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {sla.note}
                        </p>
                      </div>
                      <span className="font-mono text-base font-semibold tabular-nums text-primary sm:text-right">
                        {sla.window}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-deep whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Entrar em contato</span>
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita: Laboratório Técnico + Prova Social Adjacente */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-xl border border-border bg-primary-deep shadow-elevated-premium">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={WORKSHOP_MEDIA.image}
                    alt={WORKSHOP_MEDIA.alt}
                    fallbackTitle="Bancada Técnica CNC"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="border-t border-border-dark bg-primary-deep px-6 py-4">
                  <p className="text-xs font-medium text-primary-foreground/80 sm:text-sm">
                    {WORKSHOP_MEDIA.caption}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Depoimento Real Atribuído Adjacente à Afirmação de Tempo de Chegada */}
            <Reveal delay={0.16}>
              <figure className="rounded-xl border border-border bg-surface-elevated p-6 shadow-card-premium sm:p-7">
                <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">
                  “{CLIENT_PROOF.quote}”
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground sm:text-sm">
                  <span className="font-semibold text-foreground">{CLIENT_PROOF.author}</span>
                  <span aria-hidden="true" className="text-accent-accessible">
                    ·
                  </span>
                  <span>{CLIENT_PROOF.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
