const links = [
  { href: '#collections', label: 'Collections' },
  { href: '#about', label: 'About' },
  { href: '#newsletter', label: 'Stay in touch' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-serif text-2xl tracking-wide">
          Velluno
        </a>
        <nav className="hidden gap-8 text-sm font-medium sm:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-gold">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
