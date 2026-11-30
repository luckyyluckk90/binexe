"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?cat=tops", label: "Tops" },
  { href: "/shop?cat=outerwear", label: "Outerwear" },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const isHome = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        isHome ? "text-ink" : "border-b border-ink/10 bg-paper/90 text-ink backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <nav className="hidden items-center gap-6 text-sm tracking-wide md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tight md:absolute md:left-1/2 md:-translate-x-1/2 md:text-3xl"
        >
          DROP
        </Link>

        <div className="flex items-center gap-4 text-sm tracking-wide">
          <Link href="/shop" className="opacity-70 transition-opacity hover:opacity-100 md:hidden">
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative opacity-80 transition-opacity hover:opacity-100"
          >
            Bag
            {count > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center bg-signal px-1 text-xs font-semibold text-ink">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
