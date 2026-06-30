import Link from "next/link";

export default function MatchProcess() {
  return (
    <main className="font-body text-neutral-800">
      {/* Hero */}
      <section className="bg-brand-accent py-20 md:py-28 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-dark mb-4">Our Process</p>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-dark mb-6 leading-[1.1]">
            Match Process
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-neutral-800">
            Learn about our match process.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/how-we-work" className="btn-primary">Learn How We Work</Link>
            <Link href="/proposal" className="btn-secondary">Start a Confidential Search</Link>
          </div>
        </div>
      </section>
    </main>
  );
}