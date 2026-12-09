import { raybanProducts } from "./rayban-products.ts";
import { eyeglassesProducts } from "./eyeglasses-products.ts";
import { contactLensProducts } from "./contact-lens-products.ts";
import {
  demoAudienceFor,
  demoLensTypeFor,
  demoShapeFor,
  demoSunglassFeaturesFor,
} from "./demo-catalog-facets.ts";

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
  category: "eyeglasses" | "sunglasses" | "contact-lenses";
  categoryName: string;
  audience?: "men" | "women" | "kids" | "unisex";
  lensType?: "distance" | "toric" | "multifocal" | "color" | "solution" | "accessory";
  features?: string[];
  image: string;
  hoverImage?: string;
  alt: string;
  silhouette: string;
  colourShown: string;
  description: string;
  colors?: ProductColorVariant[];
};

export const products: Product[] = raybanProducts.map((product) => ({
  ...product,
  audience: demoAudienceFor(product),
  features: demoSunglassFeaturesFor(product.slug),
}));

export const catalogProducts: Product[] = [
  ...eyeglassesProducts.map((product) => ({
    ...product,
    audience: demoAudienceFor(product),
    silhouette: demoShapeFor(product),
  })),
  ...products,
  ...contactLensProducts.map((product) => ({
    ...product,
    lensType: demoLensTypeFor(product),
  })),
];

export function productEnquiry(product: Product) {
  return `a style similar to ${product.name} (${product.categoryName.toLowerCase()}) shown on your website. Please confirm available products, colours, sizes and pricing`;
}
