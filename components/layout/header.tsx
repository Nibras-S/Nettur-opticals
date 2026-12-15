"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Heart, Menu, X, Phone, Search, ShoppingBag, ChevronDown } from "lucide-react";
import { navigation, site } from "@/data/site";
import { megaMenus, type MegaMenuKey } from "@/data/mega-menus";
import { products } from "@/data/products";
import { useCart } from "@/components/cart/cart-context";
export function Logo({ footer = false, light = false }: { footer?: boolean; light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${footer ? "footer-logo" : "header-logo"}`}
      aria-label="Nettur Opticals home"
    >
      <Image
        src={footer ? "/branding/nettur-logo.png" : light ? "/branding/nettur-symbol-light.png" : "/branding/nettur-symbol.png"}
        alt=""
        width={footer ? 329 : 512}
        height={footer ? 78 : 512}
        className={footer ? "logo-image" : "logo-symbol"}
        priority={!footer}
        sizes={footer ? "220px" : "58px"}
      />
    </Link>
  );
}
export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isProductDetail = pathname.startsWith("/products/") && pathname !== "/products/";
  const { totalCount, openCart, wishlist, openWishlist } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  const megaMenuContent = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;
  useEffect(() => {
    const update = () => {
      if (pathnameRef.current === "/") {
        const hero = document.querySelector<HTMLElement>(".hero");
        const headerHeight = document.querySelector<HTMLElement>(".home-header")
          ?.getBoundingClientRect().height ?? 72;

        setScrolled(
          hero
            ? hero.getBoundingClientRect().bottom <= headerHeight
            : window.scrollY > 20,
        );
        return;
      }

      setScrolled(window.scrollY > 20);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    setOpen(false);
    setActiveMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!activeMenu) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeMenu]);
  useEffect(() => {
    if (!activeMenu) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        !desktopNav.current?.contains(target) &&
        !megaMenuContent.current?.contains(target)
      ) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [activeMenu]);
  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab") {
        const elements = [
          toggle.current,
          ...Array.from(
            panel.current?.querySelectorAll<HTMLElement>("a, button") || [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = elements[0],
          last = elements[elements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = before;
      document.removeEventListener("keydown", handler);
    };
  }, [open]);
  const menuKeyForHref = (href: string): MegaMenuKey | null => {
    if (href === "/collections/eyeglasses") return "eyeglasses";
    if (href === "/collections/sunglasses") return "sunglasses";
    if (href === "/collections/contact-lenses") return "contact-lenses";
    if (href === "/brands") return "brands";
    return null;
  };

  const currentMenuTabs = activeMenu ? megaMenus[activeMenu] : null;
  const currentTab =
    currentMenuTabs && (currentMenuTabs[activeTab] ?? currentMenuTabs[0]);

  const searchResults = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.trim().toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.silhouette.toLowerCase().includes(q) ||
            p.colourShown.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  return (
    <header
      className={`header ${pathname === "/" ? "home-header" : ""} ${pathname === "/" && !scrolled ? "over-hero" : ""} ${scrolled ? "scrolled" : ""} ${activeMenu ? "has-mega-menu" : ""}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="header-inner">
        {isProductDetail ? (
          <>
            <button
              type="button"
              className="header-pdp-back"
              aria-label="Go back"
              onClick={() => {
                if (typeof window !== "undefined" && window.history.length > 1) {
                  router.back();
                } else {
                  router.push("/products");
                }
              }}
            >
              <ArrowLeft size={21} strokeWidth={1.9} />
            </button>
            <span className="header-pdp-logo">
              <Logo light={(pathname === "/" && !scrolled) || Boolean(activeMenu)} />
            </span>
          </>
        ) : (
          <Logo light={(pathname === "/" && !scrolled) || Boolean(activeMenu)} />
        )}
        <nav ref={desktopNav} aria-label="Main navigation" className="desktop-nav">
          {navigation.slice(1, -1).map(([name, href]) => {
            const key = menuKeyForHref(href);
            return (
              <Link
                key={href}
                href={href}
                className={key && activeMenu === key ? "is-menu-open" : undefined}
                onMouseEnter={() => {
                  if (key) {
                    if (activeMenu !== key) setActiveTab(0);
                    setActiveMenu(key);
                  } else {
                    setActiveMenu(null);
                  }
                }}
                onFocus={() => {
                  if (key) {
                    if (activeMenu !== key) setActiveTab(0);
                    setActiveMenu(key);
                  } else {
                    setActiveMenu(null);
                  }
                }}
                onClick={() => setActiveMenu(null)}
                aria-current={
                  pathname === href || pathname.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
              >
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search eyewear"
            aria-expanded={searchOpen}
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen((prev) => !prev);
            }}
          >
            <Search size={19} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            className="header-icon-btn"
            aria-label={`View wishlist (${wishlist.length} items)`}
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen(false);
              openWishlist();
            }}
          >
            <Heart size={19} strokeWidth={1.7} />
            {wishlist.length > 0 && (
              <span className="header-cart-badge">{wishlist.length}</span>
            )}
          </button>
          <button
            type="button"
            className="header-icon-btn"
            aria-label={`View cart (${totalCount} items)`}
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen(false);
              openCart();
            }}
          >
            <ShoppingBag size={19} strokeWidth={1.7} />
            {totalCount > 0 && (
              <span className="header-cart-badge">{totalCount}</span>
            )}
          </button>
        </div>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {currentMenuTabs && currentTab && (
        <div
          className="mega-menu"
          role="region"
          aria-label={`${activeMenu} categories`}
        >
          <div className="mega-menu-inner" ref={megaMenuContent}>
            <button
              type="button"
              className="mega-menu-close"
              aria-label="Close menu"
              onClick={() => setActiveMenu(null)}
            >
              <X size={20} strokeWidth={1.8} />
            </button>
            <div className="mega-menu-tabs">
              {currentMenuTabs.map((tab, idx) => (
                <button
                  key={tab.title}
                  type="button"
                  className={`mega-menu-tab ${activeTab === idx ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveTab(idx)}
                  onFocus={() => setActiveTab(idx)}
                  onClick={() => setActiveTab(idx)}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div
              className="mega-menu-content"
              key={`${activeMenu}-${activeTab}`}
            >
              {currentTab.sectionTitle && (
                <p className="mega-menu-section-title">
                  {currentTab.sectionTitle}
                </p>
              )}
              <div className="mega-menu-cards">
                {currentTab.cards.map((card) => (
                  <Link
                    key={card.label}
                    href={card.href}
                    className="mega-menu-card"
                    onClick={() => setActiveMenu(null)}
                  >
                    <span
                      className={`mega-menu-card-img ${card.contain ? "is-contain" : ""}`}
                    >
                      <Image
                        src={card.image}
                        alt={card.label}
                        fill
                        sizes="210px"
                      />
                      {card.logo && (
                        <span
                          className={`mega-menu-brand-mark${card.logoWhite ? " is-white" : ""}`}
                          aria-hidden="true"
                        >
                          <Image src={card.logo} alt="" fill sizes="180px" />
                        </span>
                      )}
                    </span>
                    <span className="mega-menu-card-label">{card.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="header-search-bar" role="search">
          <div className="header-search-inner">
            <Search size={18} strokeWidth={1.7} className="header-search-ico" />
            <input
              ref={searchInputRef}
              type="search"
              placeholder="Search frames, shapes, or styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="button"
              className="header-search-close"
              aria-label="Close search"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
            >
              <X size={18} />
            </button>
          </div>
          {searchResults.length > 0 && (
            <div className="header-search-results">
              {searchResults.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="header-search-hit"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                >
                  <span className="header-search-thumb">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                    />
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {item.silhouette} · {item.price}
                    </small>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {open && (
        <nav
          ref={panel}
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="mobile-nav-header">
            <Logo />
            <button
              type="button"
              className="mobile-nav-close"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
            >
              <X size={22} strokeWidth={1.8} />
            </button>
          </div>
          {navigation.map(([name, href]) => {
            const key = menuKeyForHref(href);
            if (!key) {
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {name}
                </Link>
              );
            }

            return (
              <details className="mobile-nav-group" key={href}>
                <summary aria-current={pathname.startsWith(href) ? "page" : undefined}>
                  {name}
                  <ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" />
                </summary>
                <div className="mobile-nav-submenu">
                  <Link
                    className="mobile-nav-view-all"
                    href={href}
                    onClick={() => setOpen(false)}
                  >
                    View all {name}
                  </Link>
                  {megaMenus[key].map((tab) => (
                    <details className="mobile-nav-subgroup" key={tab.title}>
                      <summary>
                        {tab.sectionTitle ?? tab.title}
                        <ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" />
                      </summary>
                      <div className="mobile-nav-subgroup-links">
                        {tab.cards.map((card) => (
                          <Link
                            key={`${tab.title}-${card.label}`}
                            href={card.href}
                            onClick={() => setOpen(false)}
                          >
                            {card.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </details>
            );
          })}
          <a className="button" href={`tel:${site.telephone}`}>
            <Phone size={18} />
            Call the store
          </a>
        </nav>
      )}
    </header>
  );
}
