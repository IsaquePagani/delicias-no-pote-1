import type { Product, Promotion } from "./types";

/**
 * Cardápio do site. Para adicionar, remover ou editar produtos, altere esta lista
 * (fotos em /public/produtos) e faça um novo deploy.
 */
const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "fb-1",
    title: "Bolo de Pote de Cenoura",
    description:
      "Camadas de bolo de cenoura fofinho com cobertura cremosa de chocolate e granulado.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-cenoura.jpg",
    is_available: true,
    is_featured: true,
  },
  {
    id: "fb-2",
    title: "Bolo de Pote Chocolate com Ninho",
    description:
      "Massa de chocolate intercalada com creme de leite Ninho e finalizada com coco.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-chocolate-ninho.jpg",
    is_available: true,
    is_featured: true,
  },
  {
    id: "fb-3",
    title: "Mousse de Maracujá",
    description:
      "Mousse cremosa de maracujá coberta com a polpa da fruta, azedinha na medida.",
    price: 10,
    category: "mousses",
    image_url: "/produtos/mousse-maracuja.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-4",
    title: "Mousse de Limão",
    description: "Mousse leve e aveludada de limão, finalizada com raspas por cima.",
    price: 10,
    category: "mousses",
    image_url: "/produtos/mousse-limao.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-5",
    title: "Bolo de Pote de Chocolate",
    description:
      "Massa de chocolate fofinha em camadas com creme de chocolate e cobertura cremosa.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-chocolate.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-6",
    title: "Bolo de Pote de Oreo",
    description:
      "Camadas de massa de chocolate e creme branco com pedacinhos de biscoito Oreo.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-oreo.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-7",
    title: "Bolo de Pote de Morango",
    description:
      "Massa branca fofinha com creme e morangos frescos em cada camada.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-morango.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-8",
    title: "Bolo de Pote de Ninho",
    description:
      "Massa branca com creme de leite Ninho bem cremoso, no ponto certo de doçura.",
    price: 15,
    category: "bolos",
    image_url: "/produtos/bolo-ninho.jpg",
    is_available: true,
    is_featured: false,
  },
  {
    id: "fb-9",
    title: "Mousse de Chocolate",
    description:
      "Mousse aerado e cremoso de chocolate, geladinho e bem chocolatudo.",
    price: 10,
    category: "mousses",
    image_url: "/produtos/mousse-chocolate.jpg",
    is_available: true,
    is_featured: false,
  },
];

/** Sem avisos: o banner "Hoje" fica oculto. */
const FALLBACK_PROMOTIONS: Promotion[] = [];

/** O cardápio vem direto deste arquivo: não depende de banco de dados. */
export async function getProducts(): Promise<Product[]> {
  return FALLBACK_PRODUCTS;
}

export async function getPromotions(): Promise<Promotion[]> {
  return FALLBACK_PROMOTIONS;
}

export function promotionForDay(
  promotions: Promotion[],
  day: number,
): Promotion | null {
  return promotions.find((p) => p.day_of_week === day) ?? null;
}
