"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { EnquiryIndicator } from "@/components/ui/EnquiryIndicator";
import { Menu, Close, ChevronDown, ArrowRight } from "@/components/ui/icons";
import { categories } from "@/data/catalog";

type NavItem = { label: string; href: string };
const NAV: NavItem[] = [
  { label: "Products", href: "#categories" },
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "Resources", href: "#resources" },
  { label: "About", href: "#why-kapssn" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_var(--color-border)]">
      <div className="container flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="KAPSSN — Home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-2 text-[var(--text-sm)] font-semibold text-[var(--color-deep)] hover:text-[var(--color-brand)] transition"
            >
              Products
              <ChevronDown />
            </button>
            {productsOpen ? (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-[min(88vw,46rem)]"
              >
                <div className="rounded-lg border border-[var(--color-border)] bg-white shadow-lg p-5">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[var(--text-xs)] font-semibold uppercase tracking-widest text-[var(--color-muted)]">
                      Product categories
                    </p>
                    <a href="#categories" className="link-arrow">
                      View all <ArrowRight />
                    </a>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <a
                          href={`#categories`}
                          role="menuitem"
                          className="flex items-start justify-between gap-3 py-2 rounded hover:bg-[var(--color-surface)] px-2 -mx-2"
                        >
                          <span>
                            <span className="block text-[var(--text-sm)] font-semibold text-[var(--color-deep)]">
                              {c.title}
                            </span>
                            <span className="block text-[12px] text-[var(--color-muted)]">
                              {c.tag}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>

          {NAV.slice(1).map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="px-3 py-2 text-[var(--text-sm)] font-semibold text-[var(--color-deep)] hover:text-[var(--color-brand)] transition"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <EnquiryIndicator className="hidden xl:inline-flex" />
          <EnquiryIndicator variant="icon" className="xl:hidden" />
          <a href="#consult" className="btn btn-primary hidden md:inline-flex">
            Discuss your requirement
          </a>
          <button
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-deep)]"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="lg:hidden absolute left-0 right-0 top-full h-dvh bg-white z-30 overflow-y-auto border-t border-[var(--color-border)]"
        >
          <div className="container pt-6 pb-28 flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 border-b border-[var(--color-border)] text-[var(--color-deep)] font-semibold"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <a href="#consult" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Discuss your requirement
              </a>
              <a href="/enquiry" onClick={() => setOpen(false)} className="btn btn-secondary w-full">
                View enquiry list
              </a>
            </div>
            <div className="mt-8">
              <p className="text-[var(--text-xs)] font-semibold uppercase tracking-widest text-[var(--color-muted)] mb-3">
                Product categories
              </p>
              <ul className="grid grid-cols-1 gap-1">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <a
                      href="#categories"
                      onClick={() => setOpen(false)}
                      className="flex justify-between py-2 text-[var(--text-sm)] text-[var(--color-deep)] border-b border-[var(--color-border)]"
                    >
                      <span>{c.title}</span>
                      <span className="text-[var(--color-muted)]">{c.tag}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
