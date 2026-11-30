"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/data/products";
import { useCart } from "./CartProvider";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);

  function onAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      color,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ink/50">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`border px-3 py-2 text-sm transition-colors ${
                color === c
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-ink hover:border-ink/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ink/50">Size</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`min-w-12 border px-3 py-2 text-sm transition-colors ${
                size === s
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-ink hover:border-ink/50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAdd}
          className="flex-1 bg-ink px-6 py-4 text-sm font-semibold tracking-wide text-paper transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          {added ? "Added to bag" : "Add to bag"}
        </button>
        <button
          type="button"
          onClick={() => {
            onAdd();
            router.push("/checkout");
          }}
          className="flex-1 border border-ink px-6 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
