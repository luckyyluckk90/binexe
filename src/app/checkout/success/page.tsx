import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-28 md:px-8">
      <div className="h-1.5 w-16 bg-signal" />
      <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-ink md:text-6xl">
        Order placed
      </h1>
      <p className="mt-4 max-w-md text-ink/60">
        Thanks for shopping DROP. This is a demo confirmation — payment integration comes next.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex w-fit bg-ink px-7 py-3.5 text-sm font-semibold text-paper"
      >
        Back to shop
      </Link>
    </div>
  );
}
