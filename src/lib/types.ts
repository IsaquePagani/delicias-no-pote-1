export type CategoryId = "bolos" | "mousses";

export interface Product {
  id: number | string;
  title: string;
  description: string | null;
  price: number;
  category: CategoryId;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
  created_at?: string;
}

export interface Promotion {
  id: number | string;
  title: string;
  description: string | null;
  day_of_week: number;
  price: number | null;
  active: boolean;
  created_at?: string;
}

export interface CartLine {
  id: string;
  title: string;
  price: number;
  quantity: number;
  note?: string;
}
