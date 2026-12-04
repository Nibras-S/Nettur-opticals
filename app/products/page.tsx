import { Breadcrumbs, PageHero, VisitCTA } from "@/components/shared/ui";
import ProductGrid from "@/components/products/product-grid";
import { metadata as meta } from "@/lib/seo";
export const metadata = {
  ...meta(
    "The style edit — sample eyewear",
    "Explore illustrative eyewear styles and view their details. Ask Nettur Opticals about similar products, pricing and current availability.",
    "/products",
  ),
  robots: { index: false, follow: true },
};
export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "The style edit" }]} />
      <PageHero
        label="A LITTLE INSPIRATION"
        title="Find a look that feels like you."
        description="A closer look at a few eyewear silhouettes. These sample styles use stock photography; our team can help you discover similar products currently available in store."
      />
      <ProductGrid title="Explore the styles." />
      <VisitCTA />
    </>
  );
}
