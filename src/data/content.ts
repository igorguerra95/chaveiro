import heroPrecisionImg from '../assets/images/hero_locksmith_precision_1796132106145.jpg';
import residentialDoorImg from '../assets/images/service_residential_door_1796132106821.jpg';
import automotiveKeyImg from '../assets/images/service_automotive_key_1796132106920.jpg';
import vaultSecurityImg from '../assets/images/service_vault_security_1796132107464.jpg';
import mobileWorkshopImg from '../assets/images/about_mobile_workshop_1796132107789.jpg';

import type { ArrivalSLA, CoverageZone, HeroMetric, ServiceItem } from '../types';

export const BUSINESS_INFO = {
  brandName: 'Chaveiro',
  address: 'SEU ENDEREÇO AQUI',
  phoneDisplay: '(00) 00000-0000',
  phoneHref: 'tel:+5500000000000',
  whatsappHref:
    'https://wa.me/5500000000000?text=Ol%C3%A1%2C%20preciso%20de%20atendimento%20t%C3%A9cnico%20de%20chaveiro.',
  hours: 'Não informado',
} as const;

export const HERO_MEDIA = {
  image: heroPrecisionImg,
  alt: 'Cilindro de alta segurança em aço escovado e latão com chave de precisão dourada',
  caption: 'Abertura não destrutiva · Cilindros multiponto e fechaduras digitais',
};

export const WORKSHOP_MEDIA = {
  image: mobileWorkshopImg,
  alt: 'Bancada técnica equipada com máquina computadorizada CNC para corte de chaves e calibradores de precisão',
  caption: 'Laboratório móvel com corte computadorizado CNC e calibração micrométrica',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'eta',
    target: 18,
    suffix: ' min',
    label: 'Tempo médio de chegada',
    detail: 'Despacho imediato em perímetro urbano',
  },
  {
    id: 'non-destructive',
    target: 99.4,
    suffix: '%',
    decimals: 1,
    label: 'Aberturas sem danos',
    detail: 'Preservação integral da porta e cilindro',
  },
  {
    id: 'keys',
    target: 1420,
    suffix: '+',
    label: 'Atendimentos técnicos',
    detail: 'Chaves codificadas, imóveis e cofres',
  },
  {
    id: 'warranty',
    target: 100,
    suffix: '%',
    label: 'Garantia documentada',
    detail: 'Peças originais e calibração certificada',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residencial',
    number: '01.',
    categoryLabel: 'Residencial e Corporativo',
    title: 'Abertura técnica, troca de segredo e fechaduras digitais',
    description:
      'Intervenção limpa em portas de madeira, aço e blindadas sem marcas de arrombamento. Substituímos cilindros comprometidos na mesma visita e instalamos fechaduras biométricas com alinhamento preciso.',
    highlights: [
      'Abertura não destrutiva',
      'Cilindros multiponto e tetra',
      'Fechaduras digitais e biométricas',
      'Mestragem condominial',
    ],
    image: residentialDoorImg,
    imageAlt: 'Porta residencial em madeira nobre equipada com fechadura digital e puxador em latão acetinado',
    contactOption: 'Residencial',
    colSpanClass: 'lg:col-span-7',
  },
  {
    id: 'automotivo',
    number: '02.',
    categoryLabel: 'Automotivo e Transponders',
    title: 'Chaves codificadas, presenciais e desbloqueio veicular',
    description:
      'Desbloqueio seguro preservando vidros, borrachas e pintura. Realizamos corte computadorizado de lâminas pantográficas e programação de chips transponder e chaves presenciais direto no veículo.',
    highlights: [
      'Abertura sem risco à lataria',
      'Chave canivete e presencial',
      'Programação via OBD no local',
      'Nacionais e importados',
    ],
    image: automotiveKeyImg,
    imageAlt: 'Chave automotiva presencial com acabamento dourado ao lado de lâmina pantográfica usinada',
    contactOption: 'Automotivo',
    colSpanClass: 'lg:col-span-5',
  },
  {
    id: 'cofres',
    number: '03.',
    categoryLabel: 'Cofres e Alta Segurança',
    title: 'Abertura de cofres mecânicos e digitais sem violar a blindagem',
    description:
      'Manipulação técnica de segredos mecânicos e redefinição de painéis eletrônicos travados. Recuperamos o acesso ao patrimônio com discrição absoluta, recalibração de travas e troca de combinação.',
    highlights: [
      'Cofres mecânicos e eletrônicos',
      'Troca de segredo imediata',
      'Manutenção de ferrolhos',
      'Sigilo operacional garantido',
    ],
    image: vaultSecurityImg,
    imageAlt: 'Porta de cofre blindado com pinos de aço maciço e disco de combinação em latão',
    contactOption: 'Cofres',
    colSpanClass: 'lg:col-span-5',
  },
];

export const ARRIVAL_SLAS: ArrivalSLA[] = [
  {
    stage: 'Triagem e despacho da unidade',
    window: 'Até 2 min',
    note: 'Confirmação direta com o técnico responsável pelo atendimento.',
  },
  {
    stage: 'Deslocamento em área central',
    window: '15 a 25 min',
    note: 'Rota priorizada em viatura equipada para atendimento imediato.',
  },
  {
    stage: 'Abertura residencial sem troca',
    window: '5 a 12 min',
    note: 'Técnica de precisão preservando o mecanismo original da porta.',
  },
  {
    stage: 'Codificação automotiva no local',
    window: '20 a 35 min',
    note: 'Corte computadorizado e pareamento eletrônico na própria vaga.',
  },
];

export const COVERAGE_ZONES: CoverageZone[] = [
  {
    id: 'primaria',
    name: 'Zona Central · Raio Prioritário',
    eta: '15–20 min',
    radiusLabel: 'Até 6 km',
    description: 'Prontidão máxima com viatura posicionada próxima ao endereço base.',
    cx: 180,
    cy: 120,
    r: 36,
  },
  {
    id: 'intermediaria',
    name: 'Bairros Adjacentes · Perímetro Urbano',
    eta: '20–30 min',
    radiusLabel: '6 a 14 km',
    description: 'Cobertura contínua para residências, condomínios e estacionamentos.',
    cx: 180,
    cy: 120,
    r: 68,
  },
  {
    id: 'expandida',
    name: 'Região Metropolitana · Atendimento Agendado ou Emergencial',
    eta: '30–45 min',
    radiusLabel: '14 a 25 km',
    description: 'Despacho sob confirmação imediata de rota e disponibilidade.',
    cx: 180,
    cy: 120,
    r: 100,
  },
];

export const CLIENT_PROOF = {
  quote:
    'Tivemos uma fechadura multiponto travada na portaria principal às 22h. Em 19 minutos o técnico chegou com a bancada móvel, abriu sem danificar a folha da porta e reconfigurou o cilindro na hora.',
  author: 'Ricardo Almeida',
  role: 'Síndico Profissional · Condomínio Residencial Jardins',
};
