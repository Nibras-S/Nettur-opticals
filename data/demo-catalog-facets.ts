import type { Product } from "./products.ts";

export const demoAudiences = ["men", "women", "unisex"] as const;
export const demoEyeglassShapes = [
  "Square",
  "Rectangle",
  "Round",
  "Cat-eye",
  "Aviator",
  "Geometric",
] as const;

function stableIndex(value: string, length: number) {
  let hash = 0;
  for (const character of value.toLowerCase()) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return hash % length;
}

export function demoAudienceFor(product: Pick<Product, "slug" | "name">) {
  const search = `${product.slug} ${product.name}`.toLowerCase();
  if (/junior|kids|children|0rya/.test(search)) return "kids" as const;
  if (/woman|women|zena|skyler/.test(search)) return "women" as const;
  return demoAudiences[stableIndex(product.slug, demoAudiences.length)];
}

export function demoShapeFor(product: Pick<Product, "slug">) {
  return demoEyeglassShapes[stableIndex(product.slug, demoEyeglassShapes.length)];
}

export function demoSunglassFeaturesFor(slug: string) {
  const index = stableIndex(slug, 30);
  return [
    ...(index % 2 === 0 ? ["Polarized"] : []),
    ...(index % 3 === 0 ? ["Prescription Sun"] : []),
    ...(index % 7 === 0 ? ["Clubmaster"] : []),
  ];
}

export function demoLensTypeFor(product: Pick<Product, "name">) {
  const name = product.name.toLowerCase();
  if (/solution/.test(name)) return "solution" as const;
  if (/accessor|care kit/.test(name)) return "accessory" as const;
  if (/toric|astigmatism/.test(name)) return "toric" as const;
  if (/multifocal|multi focal/.test(name)) return "multifocal" as const;
  if (/aquacolor|aqua color|freshlook|air optix colors|lacelle|color/.test(name)) return "color" as const;
  return "distance" as const;
}
