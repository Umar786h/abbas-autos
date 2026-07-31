import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl font-bold text-gold">404</p>
      <h1 className="heading-display mt-4 text-2xl">This page took a wrong turn</h1>
      <p className="mt-3 max-w-md text-chrome/70">
        The page you are looking for does not exist or has moved. Let us get you
        back on the road.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="btn-gold">Back home</Link>
        <Link href="/inventory" className="btn-ghost">Browse cars</Link>
      </div>
    </section>
  );
}
