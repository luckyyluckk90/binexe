import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden hero-wash">
        <div className="absolute inset-0 hero-grid opacity-70" />
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
          <div className="relative h-full min-h-[100svh] animate-drift">
            <Image
              src="https://images.unsplash.com/photo-1523398002811-255412b2e0e5?auto=format&fit=crop&w=1800&q=80"
              alt="DROP lookbook"
              fill
              priority
              className="object-cover object-[center_20%] opacity-90 mix-blend-multiply md:opacity-100 md:mix-blend-normal"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/40 to-transparent md:from-paper/90" />
          </div>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-8 md:pb-24">
          <p className="animate-rise mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-ink/50">
            New season drop
          </p>
          <h1 className="animate-rise font-display text-[18vw] font-extrabold leading-[0.85] tracking-tight text-ink md:text-[9rem]" style={{ animationDelay: "80ms" }}>
            DROP
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-base leading-relaxed text-ink/70 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Streetwear cuts. Limited runs. Built for the people who move first.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <Link
              href="/shop"
              className="bg-ink px-7 py-4 text-sm font-semibold tracking-wide text-paper transition-transform hover:scale-[1.02]"
            >
              Shop the drop
            </Link>
            <Link
              href="/product/heavy-hoodie-ink"
              className="border border-ink/20 bg-paper/50 px-7 py-4 text-sm font-semibold tracking-wide text-ink backdrop-blur-sm transition-colors hover:border-ink"
            >
              View hoodie
            </Link>
          </div>
          <div className="animate-pulse-signal mt-10 h-1.5 w-16 bg-signal" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              This drop
            </h2>
            <p className="mt-2 text-sm text-ink/55">Selected pieces from the current release.</p>
          </div>
          <Link href="/shop" className="text-sm font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
