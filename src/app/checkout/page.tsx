"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { formatPrice } from "@/data/products";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    clear();
    router.push("/checkout/success");
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-32">
        <h1 className="font-display text-4xl font-bold text-ink">Checkout</h1>
        <p className="mt-4 text-ink/60">Bag is empty.</p>
        <Link href="/shop" className="mt-6 inline-block bg-ink px-6 py-3 text-sm font-semibold text-paper">
          Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <h1 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
        Checkout
      </h1>
      <p className="mt-2 text-sm text-ink/50">Demo checkout — no real payment yet.</p>

      <form onSubmit={onSubmit} className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <fieldset className="space-y-4">
            <legend className="text-xs uppercase tracking-[0.25em] text-ink/45">Contact</legend>
            <input
              required
              name="email"
              type="email"
              placeholder="Email"
              className="w-full border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
            />
          </fieldset>
          <fieldset className="space-y-4">
            <legend className="text-xs uppercase tracking-[0.25em] text-ink/45">Shipping</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="firstName"
                placeholder="First name"
                className="border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
              <input
                required
                name="lastName"
                placeholder="Last name"
                className="border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
            <input
              required
              name="address"
              placeholder="Address"
              className="w-full border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="city"
                placeholder="City"
                className="border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
              <input
                required
                name="postal"
                placeholder="Postal code"
                className="border border-ink/15 bg-paper px-4 py-3 text-sm outline-none focus:border-ink"
              />
            </div>
          </fieldset>
        </div>

        <aside className="h-fit border border-ink/10 bg-fog/40 p-6">
          <ul className="space-y-3 text-sm">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between gap-3">
                <span className="text-ink/70">
                  {item.name} × {item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between border-t border-ink/10 pt-4 text-sm font-semibold">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full bg-ink py-3.5 text-sm font-semibold text-paper disabled:opacity-60"
          >
            {submitting ? "Placing order…" : "Place order"}
          </button>
        </aside>
      </form>
    </div>
  );
}
