import { raybanProducts } from "./rayban-products.ts";

export type ProductColorVariant = {
  name: string;
  image: string;
  hoverImage?: string;
  filter?: string;
};

export type Product = {
  slug: string;
  name: string;
  price: string;
  category: "eyeglasses" | "sunglasses";
  categoryName: string;
  image: string;
  hoverImage?: string;
  alt: string;
  silhouette: string;
  colourShown: string;
  description: string;
  colors?: ProductColorVariant[];
};

export const products: Product[] = raybanProducts;

export function productEnquiry(product: Product) {
  return `a style similar to ${product.name} (${product.categoryName.toLowerCase()}) shown on your website. Please confirm available products, colours, sizes and pricing`;
}
