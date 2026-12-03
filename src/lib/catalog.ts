import { createServerClient } from "./supabase";
import type { Product, Promotion } from "./types";

/**
 * Dados de emergência: mesma carga do seed.sql, usada quando o Supabase
 * ainda não está configurado (dev local, preview da Vercel, primeiro deploy).
 * Assim o site nunca fica vazio.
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
    image_url: null,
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
    image_url: null,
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
    image_url: null,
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
    image_url: null,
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
    image_url: null,
    is_available: true,
    is_featured: false,
  },
];

/** Sem avisos de exemplo: o banner "Hoje" só aparece quando você cadastra um no /admin. */
const FALLBACK_PROMOTIONS: Promotion[] = [];

export async function getProducts(): Promise<Product[]> {
  const supabase = createServerClient();
  if (!supabase) return FALLBACK_PRODUCTS;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_available", true)
    .order("is_featured", { ascending: false })
    .order("title", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_PRODUCTS;
  return data as Product[];
}

export async function getPromotions(): Promise<Promotion[]> {
  const supabase = createServerClient();
  if (!supabase) return FALLBACK_PROMOTIONS;

  const { data, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("active", true)
    .order("day_of_week", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_PROMOTIONS;
  return data as Promotion[];
}

export function promotionForDay(
  promotions: Promotion[],
  day: number,
): Promotion | null {
  return promotions.find((p) => p.day_of_week === day) ?? null;
}
