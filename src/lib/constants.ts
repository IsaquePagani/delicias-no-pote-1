import type { CategoryId } from "./types";

export const SITE = {
  name: "Delícias no Pote",
  tagline: "Camadas de amor, feitas pra você.",
  instagramHandle: "deliciasnopot_ofc",
  instagramUrl: "https://www.instagram.com/deliciasnopot_ofc",
} as const;

export const CATEGORIES: {
  id: CategoryId;
  label: string;
  short: string;
  blurb: string;
}[] = [
  {
    id: "bolos",
    label: "Bolos de Pote",
    short: "Bolos de pote",
    blurb: "Camadas de massa, recheio e cobertura em um potinho só seu.",
  },
  {
    id: "mousses",
    label: "Mousses",
    short: "Mousses",
    blurb: "Cremosas, geladinhas e no ponto certo de doçura.",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, (typeof CATEGORIES)[number]>;

/** Valores usados na calculadora de festas e encomendas. */
export const PARTY_RATES = {
  boloPrice: 15,
  moussePrice: 10,
  /** potes por convidado */
  potsPerGuest: 1,
  /** parte dos potes que será bolo (o resto é mousse) */
  boloShare: 0.5,
} as const;

export const WEEKDAY_LABELS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const;
