export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Opening soon
          </p>
          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            Timeless pieces, thoughtfully curated.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/70">
            Velluno brings together quality craftsmanship and everyday elegance. Discover
            collections made to last.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#collections"
              className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition hover:bg-gold-dark"
            >
              Explore collections
            </a>
            <a
              href="#newsletter"
              className="rounded-full border border-ink px-7 py-3 text-sm font-semibold transition hover:border-gold hover:text-gold"
            >
              Get early access
            </a>
          </div>
        </div>
        <div className="relative aspect-square rounded-[2.5rem] bg-gradient-to-br from-sand via-cream to-gold/40 shadow-xl">
          <div className="absolute inset-10 flex items-center justify-center rounded-[2rem] border border-gold/40">
            <span className="font-serif text-7xl text-gold md:text-8xl">V</span>
          </div>
        </div>
      </div>
    </section>
  )
}
