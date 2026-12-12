const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-sand py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-ink/60 sm:flex-row">
        <span className="font-serif text-lg text-ink">Velluno</span>
        <span>© {year} Velluno. All rights reserved.</span>
      </div>
    </footer>
  )
}
