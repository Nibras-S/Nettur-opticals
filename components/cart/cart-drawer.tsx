"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { formatInr, useCart } from "@/components/cart/cart-context";
import { whatsapp } from "@/data/site";

export default function CartDrawer() {
  const {
    items,
    totalCount,
    totalAmount,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const checkoutMessage = items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.colorName}) — ${item.powerType}, ${item.lensPackage}${
          item.powerNote ? ` [${item.powerNote}]` : ""
        } × ${item.quantity} = ${formatInr((item.basePrice + item.lensPrice) * item.quantity)}`,
    )
    .join("\n");

  const whatsappHref = whatsapp(
    `Hello Nettur Opticals, I would like to enquire about my cart:\n${checkoutMessage}\nSubtotal: ${formatInr(totalAmount)}`,
  );

  return (
    <div
      className="cart-drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="cart-drawer-header">
          <div className="cart-drawer-top-row">
            <span className="cart-drawer-count">
              {totalCount} {totalCount === 1 ? "Item" : "Items"} in Cart
            </span>
            <div className="cart-drawer-subtotal-label">
              <span>Cart Subtotal :</span>
              <button
                type="button"
                className="cart-drawer-close"
                aria-label="Close cart"
                onClick={closeCart}
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
          <div className="cart-drawer-subtotal-value">
            {formatInr(totalAmount)}
          </div>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-drawer-empty">
              <p>Your cart is empty.</p>
              <Link
                href="/products"
                className="cart-drawer-view-btn"
                onClick={closeCart}
              >
                BROWSE FRAMES
              </Link>
            </div>
          ) : (
            <div className="cart-drawer-items">
              {items.map((item) => {
                const lineTotal =
                  (item.basePrice + item.lensPrice) * item.quantity;
                return (
                  <div className="cart-drawer-item" key={item.id}>
                    <div className="cart-drawer-item-row">
                      <Link
                        href={`/products/${item.slug}`}
                        className="cart-drawer-thumb"
                        onClick={closeCart}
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
                            onClick={closeCart}
                          >
                            {item.name}
                          </Link>
                          <span>{formatInr(lineTotal)}</span>
                        </div>
                        <p className="cart-drawer-meta">
                          FRAME : {item.colorName}
                        </p>
                        <p className="cart-drawer-meta">
                          LENS : {item.powerType} · {item.lensPackage}
                        </p>
                      </div>
                    </div>

                    <div className="cart-drawer-item-controls">
                      <div className="cart-drawer-qty">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-drawer-remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 size={15} strokeWidth={1.7} />
                      </button>
                    </div>
                  </div>
                );
              })}

              <Link
                href="/cart"
                className="cart-drawer-view-btn"
                onClick={closeCart}
              >
                VIEW AND EDIT CART
              </Link>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <a
              className="cart-drawer-checkout-btn"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              PROCEED TO CHECKOUT
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
