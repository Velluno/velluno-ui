import { useState } from 'react'

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  // No backend yet: the form only acknowledges the sign-up locally.
  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="newsletter" className="bg-ink py-20 text-cream">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-serif text-4xl">Be the first to know</h2>
        <p className="mt-4 text-cream/70">
          Sign up for launch news and exclusive early-access offers.
        </p>
        {submitted ? (
          <p className="mt-10 font-semibold text-gold">Thank you! We will be in touch soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="flex-1 rounded-full bg-cream/10 px-6 py-3 text-cream placeholder:text-cream/40 outline-none ring-gold focus:ring-2"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:bg-cream"
            >
              Notify me
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
