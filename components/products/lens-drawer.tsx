"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Eye,
  Glasses,
  Layers,
  Shield,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { formatInr, parseInr, useCart } from "@/components/cart/cart-context";
import type { Product } from "@/data/products";

type PowerType = {
  id: string;
  title: string;
  badge?: string;
  subtitle: string;
};

type LensPackage = {
  id: string;
  tag: string;
  tagTone: "blue" | "rose";
  title: string;
  category: "Bestsellers" | "Work Friendly" | "High Power" | "Colored";
  features: string[];
  warranty: string;
  extraPrice: number;
};

const POWER_TYPES: PowerType[] = [
  {
    id: "with-power",
    title: "With Power",
    badge: "Most common",
    subtitle: "Positive, Negative or Cylindrical",
  },
  {
    id: "zero-power",
    title: "Zero Power",
    badge: "BLU Screen lenses",
    subtitle: "Blue light block for screen protection",
  },
  {
    id: "progressive",
    title: "Progressive/Bifocals",
    subtitle: "Two powers in one eye",
  },
  {
    id: "frame-only",
    title: "Frame Only",
    subtitle: "With no lenses",
  },
];

const LENS_PACKAGES: LensPackage[] = [
  {
    id: "anti-glare",
    tag: "Free Lenses",
    tagTone: "blue",
    title: "Anti-Glare Premium",
    category: "Bestsellers",
    features: ["Double Side Anti-Glare Lens", "Scratch Resistant"],
    warranty: "6 Months Warranty",
    extraPrice: 0,
  },
  {
    id: "blu-screen",
    tag: "Free Lenses",
    tagTone: "blue",
    title: "Nettur BLU Screen",
    category: "Work Friendly",
    features: [
      "Screen Protection",
      "Minimizes Eyestrain",
      "Scratch & Smudge Resistant",
    ],
    warranty: "1 Year Warranty",
    extraPrice: 0,
  },
  {
    id: "high-index",
    tag: "Ultra Thin",
    tagTone: "rose",
    title: "Thin & Light 1.67 Index",
    category: "High Power",
    features: [
      "Up to 35% Thinner Lenses",
      "UV400 & Anti-Reflective",
      "Scratch & Dust Repellent",
    ],
    warranty: "1 Year Warranty",
    extraPrice: 1500,
  },
  {
    id: "tinted-sun",
    tag: "Outdoor Ready",
    tagTone: "rose",
    title: "Polarized UV Sun",
    category: "Colored",
    features: [
      "Glare Reduction Outdoors",
      "100% UVA / UVB Protection",
      "Impact & Scratch Resistant",
    ],
    warranty: "1 Year Warranty",
    extraPrice: 2200,
  },
];

const FILTERS = ["Bestsellers", "Work Friendly", "High Power", "Colored", "All"] as const;

export default function LensDrawer({
  open,
  onClose,
  product,
  colorName,
  image,
  onAddedToCart,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
  colorName: string;
  image: string;
  onAddedToCart: () => void;
}) {
  const { addItem } = useCart();
  const basePrice = parseInr(product.price);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPower, setSelectedPower] = useState<PowerType>(POWER_TYPES[0]);
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTERS)[number]>("Bestsellers");
  const [selectedPackage, setSelectedPackage] = useState<LensPackage>(
    LENS_PACKAGES[0],
  );
  const [powerMode, setPowerMode] = useState<"later" | "manual">("later");
  const [rightSph, setRightSph] = useState("0.00");
  const [rightCyl, setRightCyl] = useState("0.00");
  const [leftSph, setLeftSph] = useState("0.00");
  const [leftCyl, setLeftCyl] = useState("0.00");

  useEffect(() => {
    if (!open) return;
    setStep(1);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const visiblePackages =
    selectedFilter === "All" || selectedFilter === "Bestsellers"
      ? LENS_PACKAGES
      : LENS_PACKAGES.filter((pkg) => pkg.category === selectedFilter);

  const handleSelectPowerType = (pt: PowerType) => {
    setSelectedPower(pt);
    if (pt.id === "frame-only") {
      addItem({
        slug: product.slug,
        name: product.name,
        image,
        colorName,
        silhouette: product.silhouette,
        basePrice,
        lensPrice: 0,
        powerType: "Frame Only",
        lensPackage: "No Lenses",
      });
      onAddedToCart();
      onClose();
      return;
    }
    setStep(2);
  };

  const handleSelectPackage = (pkg: LensPackage) => {
    setSelectedPackage(pkg);
    setStep(3);
  };

  const handleConfirmAddToCart = () => {
    const powerNote =
      powerMode === "manual"
        ? `R: SPH ${rightSph}, CYL ${rightCyl} | L: SPH ${leftSph}, CYL ${leftCyl}`
        : "Power to be shared / confirmed in store";

    addItem({
      slug: product.slug,
      name: product.name,
      image,
      colorName,
      silhouette: product.silhouette,
      basePrice,
      lensPrice: selectedPackage.extraPrice,
      powerType: selectedPower.title,
      lensPackage: selectedPackage.title,
      powerNote,
    });
    onAddedToCart();
    onClose();
  };

  const headerTitle =
    step === 1
      ? "Select Lens Type"
      : step === 2
        ? "Choose Lens Package"
        : "Add Power";

  return (
    <div
      className="lens-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="lens-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={headerTitle}
      >
        <header className="lens-drawer-header">
          <button
            type="button"
            className="lens-drawer-icon-btn"
            aria-label={step > 1 ? "Go back" : "Close"}
            onClick={() => {
              if (step > 1) setStep((step - 1) as 1 | 2);
              else onClose();
            }}
          >
            <ArrowLeft size={19} strokeWidth={1.8} />
          </button>
          <h2>{headerTitle}</h2>
          <button
            type="button"
            className="lens-drawer-icon-btn"
            aria-label="Close lens selector"
            onClick={onClose}
          >
            <X size={19} strokeWidth={1.8} />
          </button>
        </header>

        <div className="lens-stepper" aria-label="Lens selection steps">
          <div className={`lens-step ${step === 1 ? "is-active" : "is-done"}`}>
            <span className="lens-step-dot">
              {step > 1 ? <Check size={12} strokeWidth={2.5} /> : "1"}
            </span>
            <span>Power Type</span>
          </div>
          <div
            className={`lens-step ${
              step === 2 ? "is-active" : step > 2 ? "is-done" : ""
            }`}
          >
            <span className="lens-step-dot">
              {step > 2 ? <Check size={12} strokeWidth={2.5} /> : "2"}
            </span>
            <span>Lenses</span>
          </div>
          <div className={`lens-step ${step === 3 ? "is-active" : ""}`}>
            <span className="lens-step-dot">3</span>
            <span>Add Power</span>
          </div>
        </div>

        <div className="lens-drawer-body">
          {step === 1 && (
            <div>
              <div className="lens-section-top">
                <h3>Select your Power Type:</h3>
              </div>
              <div className="lens-power-list">
                {POWER_TYPES.map((pt, idx) => (
                  <button
                    key={pt.id}
                    type="button"
                    className="lens-power-card"
                    onClick={() => handleSelectPowerType(pt)}
                  >
                    <span className="lens-power-icon">
                      {idx === 0 && <Eye size={20} strokeWidth={1.6} />}
                      {idx === 1 && <Shield size={20} strokeWidth={1.6} />}
                      {idx === 2 && <Layers size={20} strokeWidth={1.6} />}
                      {idx === 3 && <Glasses size={20} strokeWidth={1.6} />}
                    </span>
                    <span className="lens-power-copy">
                      <span className="lens-power-title-row">
                        <strong>{pt.title}</strong>
                        {pt.badge && (
                          <span className="lens-pill-badge">{pt.badge}</span>
                        )}
                      </span>
                      <span className="lens-power-sub">{pt.subtitle}</span>
                    </span>
                    <ChevronRight size={17} className="lens-chevron" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="lens-filter-row" role="group" aria-label="Filter lens packages">
                {FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={`lens-filter-chip ${
                      selectedFilter === filter ? "is-active" : ""
                    }`}
                    onClick={() => setSelectedFilter(filter)}
                  >
                    {filter === "Bestsellers" && <Sparkles size={13} />}
                    {filter === "Colored" && <Sun size={13} />}
                    <span>{filter}</span>
                  </button>
                ))}
              </div>

              <div className="lens-package-list">
                {visiblePackages.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    className="lens-package-card"
                    onClick={() => handleSelectPackage(pkg)}
                  >
                    <span
                      className={`lens-pkg-tag ${
                        pkg.tagTone === "rose" ? "is-rose" : "is-blue"
                      }`}
                    >
                      {pkg.tag}
                    </span>

                    <div className="lens-pkg-main">
                      <div className="lens-pkg-visual">
                        <div className="lens-pkg-circle">
                          <Glasses size={26} strokeWidth={1.4} />
                        </div>
                        <span className="lens-pkg-warranty">{pkg.warranty}</span>
                      </div>

                      <div className="lens-pkg-info">
                        <div className="lens-pkg-head">
                          <strong>{pkg.title}</strong>
                          <span className="lens-pkg-arrow">
                            <ChevronRight size={16} />
                          </span>
                        </div>
                        <ul className="lens-pkg-features">
                          {pkg.features.map((feat) => (
                            <li key={feat}>{feat}</li>
                          ))}
                        </ul>
                        <div className="lens-pkg-price-row">
                          <span>Frame + Lens</span>
                          <strong>
                            {formatInr(basePrice + pkg.extraPrice)}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="lens-step3">
              <h3>How would you like to add your power?</h3>
              <div className="lens-power-mode-tabs">
                <button
                  type="button"
                  className={`lens-mode-btn ${
                    powerMode === "later" ? "is-active" : ""
                  }`}
                  onClick={() => setPowerMode("later")}
                >
                  <strong>Submit Later / Check in Store</strong>
                  <span>Our opticians will verify your prescription</span>
                </button>
                <button
                  type="button"
                  className={`lens-mode-btn ${
                    powerMode === "manual" ? "is-active" : ""
                  }`}
                  onClick={() => setPowerMode("manual")}
                >
                  <strong>Enter Power Manually</strong>
                  <span>Add SPH &amp; CYL values for Right &amp; Left eye</span>
                </button>
              </div>

              {powerMode === "manual" && (
                <div className="lens-rx-grid">
                  <div className="lens-rx-eye">
                    <strong>Right Eye (OD)</strong>
                    <label>
                      <span>SPH</span>
                      <input
                        type="text"
                        value={rightSph}
                        onChange={(e) => setRightSph(e.target.value)}
                      />
                    </label>
                    <label>
                      <span>CYL</span>
                      <input
                        type="text"
                        value={rightCyl}
                        onChange={(e) => setRightCyl(e.target.value)}
                      />
                    </label>
                  </div>
                  <div className="lens-rx-eye">
                    <strong>Left Eye (OS)</strong>
                    <label>
                      <span>SPH</span>
                      <input
                        type="text"
                        value={leftSph}
                        onChange={(e) => setLeftSph(e.target.value)}
                      />
                    </label>
                    <label>
                      <span>CYL</span>
                      <input
                        type="text"
                        value={leftCyl}
                        onChange={(e) => setLeftCyl(e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              )}

              <div className="lens-summary-box">
                <div>
                  <span>Frame</span>
                  <strong>
                    {product.name} ({colorName})
                  </strong>
                </div>
                <div>
                  <span>Power Type</span>
                  <strong>{selectedPower.title}</strong>
                </div>
                <div>
                  <span>Lens Package</span>
                  <strong>{selectedPackage.title}</strong>
                </div>
                <div className="is-total">
                  <span>Total</span>
                  <strong>
                    {formatInr(basePrice + selectedPackage.extraPrice)}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                className="lens-confirm-btn"
                onClick={handleConfirmAddToCart}
              >
                ADD TO CART ·{" "}
                {formatInr(basePrice + selectedPackage.extraPrice)}
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
