"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { Eyebrow } from "@/components/shared/ui";
import ProductCard from "@/components/products/product-card";
import { products, type Product } from "@/data/products";

type FilterKey = "brand" | "usage" | "power" | "price" | "color" | "shape" | "box" | "audience" | "lensType" | "feature";
export type ProductFilterSelections = Partial<Record<FilterKey, string[]>>;

const DEMO_EYEWEAR_BRANDS = [
  "Oakley Meta",
  "Emporio Armani",
  "Fastrack",
  "Ray-Ban Meta",
  "Esprit",
  "Police",
] as const;

const SORT_OPTIONS = [
  "Recommended (Default)",
  "Bestsellers",
  "New Arrivals",
  "Price: Low to High",
  "Price: High to Low",
];

function priceValue(price: string) {
  return Number(price.replace(/[^\d.]/g, "")) || 0;
}

function priceBand(price: string) {
  const value = priceValue(price);
  if (value < 500) return "Under ₹500";
  if (value < 1000) return "₹500–₹999";
  if (value < 2000) return "₹1,000–₹1,999";
  return "₹2,000 and above";
}

function productBrand(product: Product) {
  const name = product.name.toLowerCase();
  if (name.includes("ray-ban")) return "Ray-Ban";
  if (name.includes("air optix")) return "Air Optix";
  if (name.includes("freshlook")) return "FreshLook";
  if (name.includes("acuvue")) return "Acuvue";
  if (name.includes("bausch") || name.includes("soflens")) return "Bausch + Lomb";
  if (name.includes("alcon")) return "Alcon";
  if (name.includes("aquacolor") || name.includes("aqua color")) return "Aquacolor";
  if (name.includes("aqualens")) return "Aqualens";
  return "Other";
}

function productUsage(product: Product) {
  const name = product.name.toLowerCase();
  if (name.includes("daily") || name.includes("dailies")) return "Daily";
  if (name.includes("bi-weekly") || name.includes("bi weekly") || name.includes("oasys")) return "Bi-Weekly";
  if (name.includes("monthly") || name.includes("month")) return "Monthly";
  if (name.includes("quarterly")) return "Quarterly";
  return "Other";
}

function productPower(product: Product) {
  return /zero power|plano|no power/i.test(product.name) ? "Zero Power" : "Prescription";
}

function productColor(product: Product) {
  const match = product.name.match(/\b(black|brown|blue|grey|gray|green|hazel|violet|silver|gold|turquoise)\b/i);
  if (match) return match[1].replace(/^./, (letter) => letter.toUpperCase());
  return product.category === "contact-lenses" ? "Clear" : product.colourShown;
}

function productBoxSize(product: Product) {
  const match = product.name.match(/\b(\d+)\s*(?:[- ]?lens|lens per box)/i);
  return match ? `${match[1]} lenses` : "Other";
}

function filterValue(product: Product, key: FilterKey) {
  switch (key) {
    case "brand": return productBrand(product);
    case "usage": return productUsage(product);
    case "power": return productPower(product);
    case "price": return priceBand(product.price);
    case "color": return productColor(product);
    case "shape": return product.silhouette;
    case "box": return productBoxSize(product);
    case "audience": return (product.audience ?? "unisex").replace(/^./, (letter) => letter.toUpperCase());
    case "lensType": return (product.lensType ?? "distance").replace(/^./, (letter) => letter.toUpperCase());
    case "feature": return "";
  }
}

function filterValues(product: Product, key: FilterKey) {
  if (key === "feature") return product.features ?? [];
  if (key === "brand" && product.category !== "contact-lenses") {
    return [filterValue(product, key), ...DEMO_EYEWEAR_BRANDS];
  }
  return [filterValue(product, key)];
}

function groupsFor(products: Product[]): readonly (readonly [FilterKey, string])[] {
  if (products[0]?.category === "contact-lenses") {
    return [
      ["brand", "Brand"],
      ["usage", "Usage"],
      ["power", "Power Type"],
      ["lensType", "Product Type"],
      ["price", "Price"],
      ["color", "Color"],
      ["box", "Lenses Per Box"],
    ] as const;
  }
  return [
    ["audience", "Buying For"],
    ["brand", "Brand"],
    ["shape", "Shape"],
    ...(products[0]?.category === "sunglasses" ? [["feature", "Features"] as const] : []),
    ["price", "Price"],
  ] as const;
}

export default function ProductGrid({
  items = products,
  title = "The style edit.",
  label = "A CLOSER LOOK",
  intro = "Explore a look you love. Sample styles for inspiration.",
  disclaimer = "Illustrative styles, not confirmed inventory. Ask our team about similar products, pricing and availability.",
  initialFilters,
  id = "styles",
  showControls = true,
  showHeading = true,
  listingShapes,
  selectedShape,
}: {
  items?: Product[];
  title?: string;
  label?: string;
  intro?: string;
  disclaimer?: string;
  initialFilters?: ProductFilterSelections;
  id?: string;
  showControls?: boolean;
  showHeading?: boolean;
  listingShapes?: string[];
  selectedShape?: string;
}) {
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  const [draftSort, setDraftSort] = useState(SORT_OPTIONS[0]);
  const [openGroup, setOpenGroup] = useState<FilterKey | null>(null);
  const [draftFilters, setDraftFilters] = useState<ProductFilterSelections>(initialFilters ?? {});
  const [appliedFilters, setAppliedFilters] = useState<ProductFilterSelections>(initialFilters ?? {});
  const groups = useMemo(() => groupsFor(items), [items]);

  useEffect(() => {
    if (!filterOpen && !sortOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFilterOpen(false);
        setSortOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [filterOpen, sortOpen]);

  const filteredItems = useMemo(() => {
    const filtered = items.filter((product) =>
      groups.every(([key]) => {
        const selected = appliedFilters[key];
        const values = filterValues(product, key);
        return !selected?.length || selected.some((value) => values.includes(value));
      }),
    );
    if (sort === "Price: Low to High") return [...filtered].sort((a, b) => priceValue(a.price) - priceValue(b.price));
    if (sort === "Price: High to Low") return [...filtered].sort((a, b) => priceValue(b.price) - priceValue(a.price));
    if (sort === "New Arrivals") return [...filtered].reverse();
    return filtered;
  }, [items, groups, appliedFilters, sort]);

  const appliedCount = Object.values(appliedFilters).reduce(
    (count, values) => count + (values?.length ?? 0),
    0,
  );

  const toggleValue = (key: FilterKey, value: string) => {
    setDraftFilters((current) => {
      const selected = current[key] ?? [];
      const next = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];
      return { ...current, [key]: next };
    });
  };

  if (!items.length) return null;

  return (
    <section className="section product-edit" id={id}>
      <div className="wrap">
        <div className={`section-heading${showHeading ? "" : " product-grid-controls-only"}${listingShapes ? " product-grid-with-navigation" : ""}`}>
          {showHeading && (
            <div>
              <Eyebrow>{label}</Eyebrow>
              <h2 className="editorial-title">{title}</h2>
            </div>
          )}
          <div className="product-grid-heading-actions">
            {intro && <p>{intro}</p>}
            {showControls && (
              <div className="listing-toolbar">
                {listingShapes && (
                  <>
                    <nav className="style-filters" aria-label="Frame shapes">
                      <Link href="/products" aria-current={!selectedShape ? "page" : undefined}>
                        All styles
                      </Link>
                      {listingShapes.map((shape) => (
                        <Link
                          key={shape}
                          href={`/products?shape=${encodeURIComponent(shape.toLowerCase())}`}
                          aria-current={shape === selectedShape ? "page" : undefined}
                        >
                          {shape}
                        </Link>
                      ))}
                    </nav>
                    <details className="mobile-shape-filter">
                      <summary>{selectedShape ?? "All styles"}</summary>
                      <div className="mobile-shape-options">
                        <Link
                          href="/products"
                          aria-current={!selectedShape ? "page" : undefined}
                          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                        >
                          All styles
                        </Link>
                        {listingShapes.map((shape) => (
                          <Link
                            key={shape}
                            href={`/products?shape=${encodeURIComponent(shape.toLowerCase())}`}
                            aria-current={shape === selectedShape ? "page" : undefined}
                            onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
                          >
                            {shape}
                          </Link>
                        ))}
                      </div>
                    </details>
                  </>
                )}
                <div className="listing-control">
                  <button
                    className="listing-trigger sort-trigger"
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={sortOpen}
                    onClick={() => {
                      setDraftSort(sort);
                      setFilterOpen(false);
                      setSortOpen(true);
                    }}
                  >
                    <span>Sort by</span>
                    <small>{sort.replace(" (Default)", "").toUpperCase()}</small>
                    <ChevronDown size={15} />
                  </button>
                </div>
                <button
                  className="listing-trigger filter-trigger"
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={filterOpen}
                  onClick={() => {
                    setDraftFilters(appliedFilters);
                    setOpenGroup(
                      groups.find(([key]) => appliedFilters[key]?.length)?.[0] ?? null,
                    );
                    setSortOpen(false);
                    setFilterOpen(true);
                  }}
                >
                  <span>Filters <ChevronRight size={15} /></span>
                  <small>{appliedCount ? `${appliedCount} applied` : "None applied"}</small>
                </button>
                {appliedCount > 0 && (
                  <button
                    className="listing-clear-filters"
                    type="button"
                    onClick={() => {
                      setDraftFilters({});
                      setAppliedFilters({});
                    }}
                  >
                    Clear all
                  </button>
                )}
                {listingShapes && (
                  <p className="product-result-count product-result-count-inline" role="status">
                    {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {showControls && !listingShapes && (
          <p className="product-result-count" role="status">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
          </p>
        )}
        <div className="product-grid">
          {filteredItems.map((product) => (
            <ProductCard product={product} key={product.slug} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="product-empty-state">No products match these filters.</p>
        )}
        <p className="product-disclaimer">{disclaimer}</p>
      </div>

      {(filterOpen || sortOpen) && (
        <div
          className="filter-backdrop"
          onMouseDown={() => {
            setFilterOpen(false);
            setSortOpen(false);
          }}
        >
          <aside
            className="filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={sortOpen ? "Sort products" : "Product filters"}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className="filter-drawer-header">
              <h2>{sortOpen ? "Sort by" : "Filters"}</h2>
              <button
                type="button"
                aria-label={sortOpen ? "Close sort options" : "Close filters"}
                onClick={() => {
                  setFilterOpen(false);
                  setSortOpen(false);
                }}
              >
                <X size={21} />
              </button>
            </header>
            <div className="filter-drawer-content">
              {sortOpen ? (
                <div className="sort-drawer-options" role="radiogroup" aria-label="Sort products">
                  {SORT_OPTIONS.map((option) => (
                    <label className="sort-drawer-option" key={option}>
                      <input
                        type="radio"
                        name="product-sort"
                        value={option}
                        checked={draftSort === option}
                        onChange={() => setDraftSort(option)}
                      />
                      <span>{option.replace(" (Default)", "")}</span>
                    </label>
                  ))}
                </div>
              ) : groups.map(([key, heading]) => {
                const options = Array.from(new Set(items.flatMap((product) => filterValues(product, key)))).sort();
                const expanded = openGroup === key;
                return (
                  <section className="filter-group" key={key}>
                    <button
                      className="filter-group-toggle"
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenGroup(expanded ? null : key)}
                    >
                      <span>{heading}</span>
                      <ChevronDown className={expanded ? "is-open" : ""} size={17} />
                    </button>
                    {expanded && (
                      <div className="filter-options">
                        {options.map((option) => (
                          <label className="filter-option" key={option}>
                            <input
                              type="checkbox"
                              checked={draftFilters[key]?.includes(option) ?? false}
                              onChange={() => toggleValue(key, option)}
                            />
                            <span>{option}</span>
                            <small>{items.filter((product) => filterValues(product, key).includes(option)).length}</small>
                          </label>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
            <footer className="filter-drawer-footer">
              {sortOpen ? (
                <>
                  <button
                    className="filter-apply-button"
                    type="button"
                    onClick={() => {
                      setSort(draftSort);
                      setSortOpen(false);
                    }}
                  >
                    Apply
                  </button>
                  <button
                    className="filter-reset-button"
                    type="button"
                    onClick={() => {
                      setDraftSort(SORT_OPTIONS[0]);
                      setSort(SORT_OPTIONS[0]);
                    }}
                  >
                    Reset
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="filter-apply-button"
                    type="button"
                    onClick={() => {
                      setAppliedFilters(draftFilters);
                      setFilterOpen(false);
                    }}
                  >
                    Apply {Object.values(draftFilters).reduce((count, values) => count + (values?.length ?? 0), 0) || ""}
                  </button>
                  <button
                    className="filter-reset-button"
                    type="button"
                    disabled={!Object.values(draftFilters).some((values) => values?.length)}
                    onClick={() => {
                      setDraftFilters({});
                    }}
                  >
                    Clear all
                  </button>
                </>
              )}
            </footer>
          </aside>
        </div>
      )}
    </section>
  );
}
