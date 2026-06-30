import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-brand-accent text-neutral-900 px-4 text-center">
      <h1 className="text-6xl font-heading font-bold mb-4">404</h1>
      <p className="text-lg font-body mb-6">
        Sorry, the page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-block bg-brand-primary text-white font-body px-6 py-3 rounded-full hover:bg-brand-dark transition"
      >
        Back to Home
      </Link>
    </main>
  );
}