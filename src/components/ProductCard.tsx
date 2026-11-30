import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block animate-rise"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-fog">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:768px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-80"
          style={{
            background: `linear-gradient(to top, ${product.accent}cc, transparent)`,
          }}
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium tracking-wide text-ink md:text-base">
          {product.name}
        </h3>
        <p className="shrink-0 text-sm text-ink/60">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
