import type { ReactNode } from 'react';

export type ServiceCategory = 'todos' | 'residencial' | 'automotivo' | 'cofres';

export type ContactServiceOption = 'Residencial' | 'Automotivo' | 'Cofres' | 'Emergência Geral';

export type UrgencyOption = 'Emergência imediata' | 'Agendamento técnico';

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}

export interface ServiceItem {
  id: Exclude<ServiceCategory, 'todos'>;
  number: string;
  categoryLabel: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  contactOption: ContactServiceOption;
  colSpanClass: string;
}

export interface HeroMetric {
  id: string;
  target: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface ArrivalSLA {
  stage: string;
  window: string;
  note: string;
}

export interface CoverageZone {
  id: string;
  name: string;
  eta: string;
  radiusLabel: string;
  description: string;
  cx: number;
  cy: number;
  r: number;
}
