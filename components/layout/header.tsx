"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { navigation, site } from "@/data/site";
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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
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
    const first = panel.current?.querySelector<HTMLAnchorElement>("a");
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
            panel.current?.querySelectorAll<HTMLAnchorElement>("a") || [],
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
  return (
    <header
      className={`header ${pathname === "/" ? "home-header" : ""} ${pathname === "/" && !scrolled ? "over-hero" : ""} ${scrolled ? "scrolled" : ""}`}
    >
      <div className="header-inner">
        <Logo light={pathname === "/" && !scrolled} />
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.slice(1, -1).map(([name, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname === href || pathname.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="header-contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          Visit our store
        </Link>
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
      {open && (
        <nav
          ref={panel}
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map(([name, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
          <a className="button" href={`tel:${site.telephone}`}>
            <Phone size={18} />
            Call the store
          </a>
        </nav>
      )}
    </header>
  );
}
