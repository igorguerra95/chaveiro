import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, COVERAGE_ZONES } from '../data/content';
import type { ContactServiceOption, UrgencyOption } from '../types';
import { Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedService: ContactServiceOption;
  focusTrigger: number;
}

interface FormState {
  name: string;
  phone: string;
  service: ContactServiceOption;
  urgency: UrgencyOption;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  details?: string;
}

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({ selectedService, focusTrigger }: ContactSectionProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(COVERAGE_ZONES[0].id);
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: selectedService,
    urgency: 'Emergência imediata',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: selectedService }));
  }, [selectedService]);

  useEffect(() => {
    if (focusTrigger === 0) return;
    const nameInput = document.getElementById('contato-nome');
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  }, [focusTrigger]);

  const activeZone =
    COVERAGE_ZONES.find((zone) => zone.id === activeZoneId) ?? COVERAGE_ZONES[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome para identificação do atendimento.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    if (form.details.trim().length < 8) {
      nextErrors.details = 'Descreva brevemente o ocorrido e o bairro ou ponto de referência.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  const buildWhatsAppSummaryUrl = (data: FormState) => {
    const message = [
      `Olá! Solicitação via site Chaveiro:`,
      `Nome: ${data.name}`,
      `Telefone: ${data.phone}`,
      `Serviço: ${data.service}`,
      `Prioridade: ${data.urgency}`,
      `Detalhes: ${data.details}`,
    ].join('\n');
    return `https://wa.me/5500000000000?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="contato" className="border-t border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-accent-accessible sm:text-sm">
              03. Central de Despacho e Localização
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
              Acione um técnico agora
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Envie os detalhes do chamado ou ligue diretamente. Nossa equipe confirma o tempo de
              deslocamento e envia a unidade móvel mais próxima.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Dados Oficiais + Mapa Interativo de Cobertura */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-xl border border-border bg-surface-elevated p-6 shadow-card-premium">
                <h3 className="font-display text-lg font-bold text-foreground">
                  Canais diretos de atendimento
                </h3>

                <dl className="mt-5 space-y-4 border-t border-border pt-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Telefone e WhatsApp
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="font-mono text-base font-semibold tabular-nums text-foreground transition-colors hover:text-primary"
                        >
                          {BUSINESS_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">Endereço base</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {BUSINESS_INFO.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Horário de funcionamento
                      </dt>
                      <dd className="mt-0.5 font-medium text-foreground">{BUSINESS_INFO.hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </Reveal>

            {/* Mapa Tático Interativo de Raio e Tempo de Chegada */}
            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-xl border border-border-dark bg-primary-deep text-primary-foreground shadow-card-premium">
                <div className="flex items-center justify-between border-b border-border-dark px-5 py-4">
                  <div>
                    <h3 className="font-display text-sm font-bold text-primary-foreground">
                      Mapa de cobertura e despacho
                    </h3>
                    <p className="text-xs text-primary-foreground/70">{BUSINESS_INFO.address}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                    {activeZone.eta}
                  </span>
                </div>

                {/* Mapa Vetorial Arquitetônico */}
                <div className="relative bg-primary-deep px-4 py-4">
                  <svg
                    viewBox="0 0 360 240"
                    className="h-52 w-full rounded-lg border border-border-dark/70 bg-primary-deep"
                    role="img"
                    aria-label={`Mapa esquemático de cobertura a partir de ${BUSINESS_INFO.address} com tempo estimado de ${activeZone.eta}`}
                  >
                    <defs>
                      <pattern
                        id="dispatchGrid"
                        width="24"
                        height="24"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="hsl(224 44% 26%)"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>

                    <rect width="360" height="240" fill="url(#dispatchGrid)" />

                    {/* Eixos viários estilizados */}
                    <path
                      d="M 0 120 L 360 120 M 180 0 L 180 240 M 40 35 L 320 205 M 320 35 L 40 205"
                      stroke="hsl(224 44% 30%)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />

                    {/* Anéis de cobertura selecionáveis */}
                    {[...COVERAGE_ZONES].reverse().map((zone) => {
                      const isSelected = zone.id === activeZoneId;
                      return (
                        <circle
                          key={zone.id}
                          cx={zone.cx}
                          cy={zone.cy}
                          r={zone.r}
                          fill={isSelected ? 'hsl(46 65% 52% / 0.14)' : 'transparent'}
                          stroke={
                            isSelected ? 'hsl(46 65% 52%)' : 'hsl(224 50% 42% / 0.65)'
                          }
                          strokeWidth={isSelected ? 1.8 : 1}
                          className="cursor-pointer transition-all duration-200"
                          onClick={() => setActiveZoneId(zone.id)}
                        />
                      );
                    })}

                    {/* Ponto central da base */}
                    <circle cx="180" cy="120" r="10" fill="hsl(46 65% 52% / 0.25)" />
                    <circle
                      cx="180"
                      cy="120"
                      r="5"
                      fill="hsl(46 65% 52%)"
                      stroke="hsl(224 72% 15%)"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Seletores de Zona */}
                  <div className="mt-4 grid grid-cols-3 gap-1.5">
                    {COVERAGE_ZONES.map((zone) => {
                      const isSelected = zone.id === activeZoneId;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => setActiveZoneId(zone.id)}
                          className={`min-h-[40px] rounded-md border px-2 py-1.5 text-center transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? 'border-accent bg-accent/15 text-primary-foreground'
                              : 'border-border-dark bg-primary/20 text-primary-foreground/70 hover:text-primary-foreground'
                          }`}
                        >
                          <span className="block font-mono text-xs font-semibold tabular-nums text-accent">
                            {zone.radiusLabel}
                          </span>
                          <span className="block truncate text-[11px] font-medium">
                            {zone.eta}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-primary-foreground/75">
                    <strong className="font-semibold text-primary-foreground">
                      {activeZone.name}:
                    </strong>{' '}
                    {activeZone.description}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita: Formulário de Contato Validado */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-border bg-surface-elevated p-6 shadow-card-premium sm:p-8">
                {submittedData ? (
                  <div className="py-4" role="status" aria-live="polite">
                    <div className="flex items-center gap-3 text-success">
                      <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-foreground">
                        Solicitação registrada com sucesso
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Recebemos os dados do atendimento de{' '}
                      <strong className="font-semibold text-foreground">
                        {submittedData.name}
                      </strong>{' '}
                      para <strong className="font-semibold text-foreground">{submittedData.service}</strong>.
                      Para agilizar o despacho imediato da viatura, finalize o envio direto pelo
                      WhatsApp ou aguarde nosso retorno no número informado.
                    </p>

                    <div className="mt-6 space-y-2 rounded-lg border border-border bg-surface p-4 text-sm">
                      <p>
                        <span className="font-medium text-muted-foreground">Telefone:</span>{' '}
                        <span className="font-mono tabular-nums font-semibold text-foreground">
                          {submittedData.phone}
                        </span>
                      </p>
                      <p>
                        <span className="font-medium text-muted-foreground">Prioridade:</span>{' '}
                        <span className="font-semibold text-foreground">
                          {submittedData.urgency}
                        </span>
                      </p>
                      <p>
                        <span className="font-medium text-muted-foreground">Ocorrência:</span>{' '}
                        <span className="text-foreground">{submittedData.details}</span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={buildWhatsAppSummaryUrl(submittedData)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-3 text-sm font-bold text-whatsapp-foreground transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar protocolo no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedData(null);
                          setForm({
                            name: '',
                            phone: '',
                            service: selectedService,
                            urgency: 'Emergência imediata',
                            details: '',
                          });
                        }}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Nova solicitação
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="border-b border-border pb-4">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        Solicitar atendimento técnico
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Preencha os campos abaixo para prioridade de rota e orçamento objetivo.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contato-nome"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Nome completo
                        </label>
                        <input
                          id="contato-nome"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Ex.: Mariana Ferreira"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contato-telefone"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Telefone / WhatsApp
                        </label>
                        <input
                          id="contato-telefone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => {
                            const formatted = formatBrazilianPhone(e.target.value);
                            setForm((prev) => ({ ...prev, phone: formatted }));
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder="(00) 00000-0000"
                          aria-invalid={Boolean(errors.phone)}
                          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-background px-3.5 py-2.5 font-mono text-sm tabular-nums text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                        />
                        {errors.phone && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contato-servico"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Tipo de serviço
                        </label>
                        <select
                          id="contato-servico"
                          name="service"
                          value={form.service}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              service: e.target.value as ContactServiceOption,
                            }))
                          }
                          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                        >
                          <option value="Residencial">Chaveiro Residencial</option>
                          <option value="Automotivo">Chaveiro Automotivo</option>
                          <option value="Cofres">Cofres e Alta Segurança</option>
                          <option value="Emergência Geral">Emergência Geral</option>
                        </select>
                      </div>

                      <div>
                        <span className="block text-sm font-semibold text-foreground">
                          Prioridade
                        </span>
                        <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border border-border bg-surface p-1">
                          {(
                            ['Emergência imediata', 'Agendamento técnico'] as UrgencyOption[]
                          ).map((option) => {
                            const active = form.urgency === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, urgency: option }))
                                }
                                className={`min-h-[38px] rounded-md px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                  active
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                }`}
                              >
                                {option === 'Emergência imediata' ? 'Imediata' : 'Agendar'}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contato-detalhes"
                        className="block text-sm font-semibold text-foreground"
                      >
                        Ocorrido e endereço para atendimento
                      </label>
                      <textarea
                        id="contato-detalhes"
                        name="details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, details: e.target.value }));
                          if (errors.details) {
                            setErrors((prev) => ({ ...prev, details: undefined }));
                          }
                        }}
                        placeholder="Ex.: Porta residencial trancada com chave pelo lado interno ou modelo/ano do veículo e bairro."
                        aria-invalid={Boolean(errors.details)}
                        className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
                      />
                      {errors.details && (
                        <p
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.details}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-stretch justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
                      <p className="text-xs text-muted-foreground">
                        Atendimento direto pelo telefone{' '}
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          {BUSINESS_INFO.phoneDisplay}
                        </span>
                      </p>

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-gold-gradient px-7 py-3 text-sm font-bold text-accent-foreground shadow-cta-gold transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Entrar em contato</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
