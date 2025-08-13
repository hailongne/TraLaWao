export interface Product {
  id?: number | string;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  brand?: string;
  category?: string;
  intro?: string;
  thumbnail?: string;
  images?: string[];
}
