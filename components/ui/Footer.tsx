const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const legalLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
]

export default function Footer() {
  return (
    <footer className="border-t border-foam/8 bg-abyss">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Wordmark + copy */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <span className="font-display text-lg tracking-[0.18em] uppercase text-foam/80">
            AQUA
          </span>
          <p className="font-ui text-xs text-foam/25">
            &copy; {new Date().getFullYear()} Aqua Studio. All rights reserved.
          </p>
        </div>

        {/* Nav */}
        <nav className="flex flex-wrap justify-center gap-6">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-ui text-xs tracking-widest uppercase text-foam/35 hover:text-foam/70 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Legal */}
        <div className="flex gap-4">
          {legalLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-ui text-xs tracking-widest uppercase text-foam/25 hover:text-foam/50 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
