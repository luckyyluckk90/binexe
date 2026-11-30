import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-display text-4xl font-bold tracking-tight text-ink">DROP</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
            Streetwear. Limited drops. Built for the next release.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-ink/70">
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <Link href="/cart" className="hover:text-ink">
            Bag
          </Link>
        </div>
      </div>
      <div className="border-t border-ink/10 px-5 py-4 text-xs text-ink/40 md:px-8">
        © {new Date().getFullYear()} DROP
      </div>
    </footer>
  );
}
