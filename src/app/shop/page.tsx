import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products, type Product } from "@/data/products";

type SearchParams = Promise<{ cat?: string }>;

const labels: Record<string, string> = {
  tops: "Tops",
  bottoms: "Bottoms",
  outerwear: "Outerwear",
  accessories: "Accessories",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const cat = params.cat as Product["category"] | undefined;
  const list = cat ? products.filter((p) => p.category === cat) : products;
  const title = cat ? labels[cat] ?? "Shop" : "Shop";

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-ink/45">Catalogue</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
          {title}
        </h1>
        <div className="mt-6 flex flex-wrap gap-2">
          <FilterChip href="/shop" active={!cat} label="All" />
          {Object.entries(labels).map(([key, label]) => (
            <FilterChip
              key={key}
              href={`/shop?cat=${key}`}
              active={cat === key}
              label={label}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-8">
        {list.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`border px-3 py-1.5 text-xs tracking-wide transition-colors ${
        active
          ? "border-ink bg-ink text-paper"
          : "border-ink/15 text-ink/70 hover:border-ink/40"
      }`}
    >
      {label}
    </Link>
  );
}
