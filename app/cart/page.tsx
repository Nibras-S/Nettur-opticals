"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { formatInr, useCart } from "@/components/cart/cart-context";
import { whatsapp } from "@/data/site";

export default function CartPage() {
  const { items, totalCount, totalAmount, removeItem, repeatItem, clearCart } =
    useCart();

  const lensTotal = items.reduce(
    (sum, item) => sum + item.lensPrice * item.quantity,
    0,
  );
  const frameTotal = totalAmount - lensTotal;

  const checkoutMessage = items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.colorName}) — ${item.powerType}, ${item.lensPackage}${
          item.powerNote ? ` [${item.powerNote}]` : ""
        } × ${item.quantity} = ${formatInr((item.basePrice + item.lensPrice) * item.quantity)}`,
    )
    .join("\n");

  const whatsappHref = whatsapp(
    `Hello Nettur Opticals, I would like to enquire about my cart:\n${checkoutMessage}\nTotal: ${formatInr(totalAmount)}`,
  );

  return (
    <section className="cart-page">
      <div className="wrap cart-layout">
        <div className="cart-items-col">
          <div className="cart-heading-row">
            <h1>
              Cart ({totalCount} {totalCount === 1 ? "Item" : "Items"})
            </h1>
            {items.length > 0 && (
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
              >
                Clear cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="cart-empty-card">
              <p>Your cart is currently empty.</p>
              <Link href="/products" className="button">
                Browse eyewear styles
              </Link>
            </div>
          ) : (
            <div className="cart-list">
              {items.map((item) => {
                const lineTotal =
                  (item.basePrice + item.lensPrice) * item.quantity;
                return (
                  <article className="cart-item-card" key={item.id}>
                    <div className="cart-item-main">
                      <Link
                        href={`/products/${item.slug}`}
                        className="cart-item-thumb"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="140px"
                        />
                      </Link>
                      <div className="cart-item-details">
                        <div className="cart-item-top">
                          <div>
                            <h2>
                              <Link href={`/products/${item.slug}`}>
                                {item.name}
                              </Link>
                            </h2>
                            <p className="cart-item-meta">
                              {item.colorName} · {item.silhouette} ·{" "}
                              {item.powerType} ({item.lensPackage})
                            </p>
                            {item.powerNote && (
                              <p className="cart-item-power">{item.powerNote}</p>
                            )}
                          </div>
                          <strong className="cart-item-price">
                            {formatInr(lineTotal)}
                          </strong>
                        </div>

                        <div className="cart-item-final">
                          <span>
                            Final Price{" "}
                            {item.quantity > 1 ? `(×${item.quantity})` : ""}
                          </span>
                          <strong>{formatInr(lineTotal)}</strong>
                        </div>

                        <div className="cart-item-actions">
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                          <span aria-hidden="true">|</span>
                          <button
                            type="button"
                            onClick={() => repeatItem(item.id)}
                          >
                            Repeat
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="cart-summary-col">
          <h2>Bill Details</h2>
          <div className="cart-bill-card">
            <div className="cart-bill-row">
              <span>Total item price</span>
              <span>{formatInr(frameTotal)}</span>
            </div>
            <div className="cart-bill-row">
              <span>Lens package</span>
              <span>{lensTotal > 0 ? formatInr(lensTotal) : "Included"}</span>
            </div>
            <div className="cart-bill-row is-total">
              <strong>Total payable</strong>
              <strong>{formatInr(totalAmount)}</strong>
            </div>
          </div>

          <div className="cart-safe-note">
            <ShieldCheck size={16} strokeWidth={1.8} />
            <span>100% authentic frames · Guided fitting in Thalassery</span>
          </div>

          {items.length > 0 ? (
            <a
              className="cart-checkout-btn"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>Proceed To Enquiry</span>
              <ArrowRight size={16} />
            </a>
          ) : (
            <Link className="cart-checkout-btn" href="/products">
              <span>Explore Frames</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </aside>
      </div>
    </section>
  );
}
