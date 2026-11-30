"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/data/products";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, itemKey } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">Bag</h1>

      {items.length === 0 ? (
        <div className="mt-12 max-w-md">
          <p className="text-ink/60">Your bag is empty.</p>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-ink px-6 py-3 text-sm font-semibold text-paper"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
          <ul className="space-y-6">
            {items.map((item) => {
              const key = itemKey(item);
              return (
                <li key={key} className="flex gap-4 border-b border-ink/10 pb-6">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-fog">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={`/product/${item.slug}`} className="font-medium text-ink hover:underline">
                          {item.name}
                        </Link>
                        <p className="mt-1 text-sm text-ink/50">
                          {item.color} · {item.size}
                        </p>
                      </div>
                      <p className="text-sm text-ink/70">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                    <div className="mt-auto flex items-center gap-4 pt-3">
                      <div className="flex items-center border border-ink/15">
                        <button
                          type="button"
                          className="px-3 py-1 text-sm"
                          onClick={() => updateQuantity(key, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          className="px-3 py-1 text-sm"
                          onClick={() => updateQuantity(key, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(key)}
                        className="text-xs text-ink/45 underline-offset-2 hover:text-ink hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit border border-ink/10 bg-fog/40 p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-semibold text-ink">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-ink/45">Shipping calculated at checkout.</p>
            <Link
              href="/checkout"
              className="mt-6 block bg-ink py-3.5 text-center text-sm font-semibold text-paper"
            >
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
