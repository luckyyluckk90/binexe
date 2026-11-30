import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice, getProduct, products } from "@/data/products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-24 pt-28 md:grid-cols-2 md:gap-14 md:px-8 md:pt-32">
      <div className="relative aspect-[4/5] overflow-hidden bg-fog">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          className="object-cover"
          sizes="(max-width:768px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-col justify-center">
        <Link href="/shop" className="text-xs uppercase tracking-[0.25em] text-ink/45 hover:text-ink">
          Back to shop
        </Link>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
          {product.name}
        </h1>
        <p className="mt-3 text-lg text-ink/70">{formatPrice(product.price)}</p>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/65 md:text-base">
          {product.description}
        </p>
        <div className="mt-10">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
