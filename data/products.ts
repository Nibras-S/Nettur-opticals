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
// Demonstration styles from stock and generated imagery. Replace with owner-approved product records before launch.
// Prices, sizes, brands, inventory and warranties are intentionally not fabricated.
export const products: Product[] = [
  {
    slug: "square-edit",
    name: "Square Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/square-edit.webp",
    alt: "Black square eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Square",
    colourShown: "Black",
    description:
      "A confident square silhouette with clean, softly rounded edges. Explore the look and ask our team about similar frames and a comfortable fit.",
  },
  {
    slug: "rectangle-edit",
    name: "Rectangle Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/rectangle-edit.webp",
    alt: "Dark gunmetal tones rectangle eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Rectangle",
    colourShown: "Dark gunmetal tones",
    description:
      "An understated rectangular outline for an everyday point of view. Use this sample as inspiration when discussing frame shape and personal preferences.",
  },
  {
    slug: "round-edit",
    name: "Round Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/round-edit.webp",
    alt: "Gold tones round eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Round",
    colourShown: "Gold tones",
    description:
      "A fine circular outline with a lighter visual character. Discover the style, then speak to our team about similar available options.",
  },
  {
    slug: "cat-eye-edit",
    name: "Cat-eye Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/cat-eye-edit.webp",
    alt: "Burgundy cat-eye eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Cat-eye",
    colourShown: "Burgundy",
    description:
      "A softly lifted outline with an expressive point of view. Bring this inspiration to your conversation about style, fit and colour.",
  },
  {
    slug: "aviator-edit",
    name: "Aviator Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/aviator-edit.webp",
    alt: "Bronze tones aviator eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Aviator",
    colourShown: "Bronze tones",
    description:
      "A distinctive double-bridge silhouette and softly curved lenses. Explore this illustrative look and enquire about comparable frames in store.",
  },
  {
    slug: "geometric-edit",
    name: "Geometric Edit",
    category: "eyeglasses",
    categoryName: "Eyeglasses",
    image: "/images/products/geometric-edit.webp",
    alt: "Champagne-gold tones geometric eyeglasses on an ivory studio background — generated sample visualization",
    silhouette: "Geometric",
    colourShown: "Champagne-gold tones",
    description:
      "A considered geometric outline with a different perspective. Use this sample to start a conversation about shape, fit and your individual style.",
  },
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
