export type Product = {
  slug: string;
  name: string;
  category: "eyeglasses" | "sunglasses";
  categoryName: string;
  image: string;
  alt: string;
  silhouette: string;
  colourShown: string;
  description: string;
};
// Demonstration styles from stock photography. Replace with owner-approved product records before launch.
// Prices, sizes, brands, inventory and warranties are intentionally not fabricated.
export const products: Product[] = [
  {
    slug: "everyday-browline",
    name: "Everyday Browline",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/eyeglasses.webp",
    alt: "Tortoiseshell browline eyeglasses on a light surface — sample style photography",
    silhouette: "Browline",
    colourShown: "Tortoiseshell & gold tones",
    description:
      "A defined upper line and a lighter lower rim give this illustrative style a familiar, understated character. Use it as a starting point for a conversation about your next frame.",
  },
  {
    slug: "classic-square-sunglasses",
    name: "Classic Square",
    category: "sunglasses",
    categoryName: "Sunglasses",
    image: "/images/sunglasses.webp",
    alt: "Black square sunglasses on a light surface — sample style photography",
    silhouette: "Square",
    colourShown: "Black with dark lenses",
    description:
      "A bold, uncomplicated silhouette for a sunny point of view. Explore the look, then ask our team about similar sunglasses and the lens options currently available.",
  },
  {
    slug: "round-metal-sunglasses",
    name: "Round Perspective",
    category: "sunglasses",
    categoryName: "Sunglasses",
    image: "/images/round-sunglasses.webp",
    alt: "Round gold-tone sunglasses with green lenses — sample style photography",
    silhouette: "Round",
    colourShown: "Gold tones with green lenses",
    description:
      "Soft curves and a fine, understated outline give this illustrative style a different perspective. Speak to our team about similar looks and finding a fit that feels right.",
  },
];
export function productEnquiry(product: Product) {
  return `a style similar to ${product.name} (${product.categoryName.toLowerCase()}) shown on your website. Please confirm available products, colours, sizes and pricing`;
}
