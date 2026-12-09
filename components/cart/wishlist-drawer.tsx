"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ShoppingBag, Trash2, X } from "lucide-react";
import { parseInr, useCart } from "@/components/cart/cart-context";

export default function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    closeWishlist,
    toggleWishlist,
    addItem,
    openCart,
  } = useCart();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWishlist();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  return (
    <div
      className="cart-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeWishlist();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
      >
        <div className="cart-drawer-header">
          <div className="cart-drawer-top-row">
            <span className="cart-drawer-count">
              {wishlist.length} {wishlist.length === 1 ? "Item" : "Items"} in
              Wishlist
            </span>
            <button
              type="button"
              className="cart-drawer-close"
              aria-label="Close wishlist"
              onClick={closeWishlist}
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="cart-drawer-body">
          {wishlist.length === 0 ? (
            <div className="cart-drawer-empty">
              <p>Your wishlist is empty.</p>
              <Link
                href="/products"
                className="cart-drawer-view-btn"
                onClick={closeWishlist}
              >
                EXPLORE FRAMES
              </Link>
            </div>
          ) : (
            <div className="cart-drawer-items">
              {wishlist.map((item) => (
                <div className="cart-drawer-item" key={item.slug}>
                  <div className="cart-drawer-item-row">
                    <Link
                      href={`/products/${item.slug}`}
                      className="cart-drawer-thumb"
                      onClick={closeWishlist}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                      />
                    </Link>
                    <div className="cart-drawer-item-info">
                      <div className="cart-drawer-item-head">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeWishlist}
                        >
                          {item.name}
                        </Link>
                        <span>{item.price}</span>
                      </div>
                      <p className="cart-drawer-meta">{item.silhouette}</p>
                    </div>
                  </div>
                  <div className="cart-drawer-item-controls">
                    <button
                      type="button"
                      className="wishlist-move-btn"
                      onClick={() => {
                        addItem({
                          slug: item.slug,
                          name: item.name,
                          image: item.image,
                          colorName: "Default",
                          silhouette: item.silhouette,
                          basePrice: parseInr(item.price),
                          lensPrice: 0,
                          powerType: "Frame Only",
                          lensPackage: "Standard Frame",
                        });
                        openCart();
                      }}
                    >
                      <ShoppingBag size={13} />
                      <span>ADD TO CART</span>
                    </button>
                    <button
                      type="button"
                      className="cart-drawer-remove"
                      aria-label={`Remove ${item.name} from wishlist`}
                      onClick={() => toggleWishlist(item)}
                    >
                      <Trash2 size={15} strokeWidth={1.7} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
