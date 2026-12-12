const categories = [
  { name: 'Home & Living', description: 'Objects that make a house feel like home.', tone: 'from-sand to-gold/30' },
  { name: 'Fashion', description: 'Refined essentials for every season.', tone: 'from-gold/20 to-sand' },
  { name: 'Accessories', description: 'Small details with lasting character.', tone: 'from-cream to-gold/40' },
]

export default function Categories() {
  return (
    <section id="collections" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-4xl">Collections</h2>
        <p className="mt-3 text-ink/70">A first look at what is coming to Velluno.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {categories.map((category) => (
            <article key={category.name} className="group">
              <div
                className={`aspect-[4/5] rounded-3xl bg-gradient-to-br ${category.tone} transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg`}
              />
              <h3 className="mt-5 text-lg font-semibold">{category.name}</h3>
              <p className="mt-1 text-sm text-ink/70">{category.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
