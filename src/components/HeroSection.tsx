import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, HERO_MEDIA, HERO_METRICS } from '../data/content';
import { AnimatedCounter } from './MotionPrimitives';
import { ResilientImage } from './ui/ResilientImage';

interface HeroSectionProps {
  onCallNowClick: () => void;
}

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function HeroSection({ onCallNowClick }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-primary-deep bg-navy-gradient text-primary-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grain-overlay"
      />
      {/* Luz arquitetônica sutil no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Headline dramática + Subheadline + CTA */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <motion.p
                variants={heroItemVariants}
                className="text-xs font-medium tracking-[0.04em] text-accent sm:text-sm"
              >
                Atendimento Técnico Imediato · Residencial, Automotivo e Cofres
              </motion.p>

              <motion.h1
                variants={heroItemVariants}
                className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,5.4vw,5.25rem)] font-bold leading-[1.02] tracking-[-0.035em] text-primary-foreground"
              >
                Portas abertas em minutos. Segurança sem concessões.
              </motion.h1>

              <motion.p
                variants={heroItemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg"
              >
                Desbloqueio não destrutivo de cilindros multiponto, codificação de chaves automotivas
                no local e abertura técnica de cofres com unidade móvel equipada.
              </motion.p>

              <motion.div
                variants={heroItemVariants}
                className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
              >
                <button
                  type="button"
                  onClick={onCallNowClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-gold-gradient px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-cta-gold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Chamar Agora</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-border-dark bg-primary/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:border-accent/60 hover:bg-primary/50 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              variants={heroItemVariants}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border-dark pt-5 text-xs text-primary-foreground/75 sm:text-sm"
            >
              <span>Base operacional: {BUSINESS_INFO.address}</span>
              <span aria-hidden="true" className="text-accent">
                ·
              </span>
              <span>Horário: {BUSINESS_INFO.hours}</span>
            </motion.div>
          </motion.div>

          {/* Coluna Direita: Fotografia editorial em 12 colunas balanceadas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-border-dark bg-primary-deep shadow-elevated-premium sm:min-h-[360px] lg:min-h-full">
              <ResilientImage
                src={HERO_MEDIA.image}
                alt={HERO_MEDIA.alt}
                fallbackTitle="Engenharia de Acesso"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-primary-deep/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-accent sm:text-sm">{HERO_MEDIA.caption}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Faixa de Métricas Animadas em linha completa (4 colunas) */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border-dark bg-border-dark sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between bg-primary-deep/90 p-5 sm:p-6"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-accent sm:text-4xl">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                />
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-primary-foreground">{metric.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/70">
                  {metric.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
