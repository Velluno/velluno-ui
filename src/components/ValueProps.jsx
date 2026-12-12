const values = [
  { title: 'Carefully selected', text: 'Every product is chosen for its quality, design and durability.' },
  { title: 'Fast delivery', text: 'Reliable shipping, so your order arrives when you expect it.' },
  { title: 'Easy returns', text: 'Not quite right? Return it within 30 days, no questions asked.' },
]

export default function ValueProps() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-4xl">Why Velluno</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-3xl border border-sand bg-white p-8 text-center">
              <div className="mx-auto mb-5 h-1 w-10 rounded bg-gold" />
              <h3 className="text-lg font-semibold">{value.title}</h3>
              <p className="mt-3 text-sm text-ink/70">{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
