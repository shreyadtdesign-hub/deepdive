'use client'

import { useState } from 'react'

const links = ['Work', 'About', 'Contact']

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* backdrop blur strip */}
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-md border-b border-foam/5" />

      <nav className="relative max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#"
          className="font-display text-xl tracking-[0.18em] uppercase text-foam hover:text-glow transition-colors duration-200"
        >
          AQUA
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="font-ui text-sm tracking-widest uppercase text-foam/60 hover:text-foam transition-colors duration-200"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 font-ui text-sm tracking-wider uppercase px-5 py-2 rounded-full border border-glow/40 text-glow hover:bg-glow/10 transition-all duration-200"
        >
          Let&rsquo;s talk
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10"
        >
          <span
            className={`block h-px w-6 bg-foam transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[3.5px]' : ''}`}
          />
          <span
            className={`block h-px w-6 bg-foam transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`}
          />
          <span
            className={`block h-px w-6 bg-foam transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[3.5px]' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-64' : 'max-h-0'}`}
      >
        <ul className="relative bg-abyss border-t border-foam/5 flex flex-col px-6 py-6 gap-6">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-ui text-base tracking-widest uppercase text-foam/70 hover:text-foam transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="font-ui text-base tracking-widest uppercase text-glow"
            >
              Let&rsquo;s talk →
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
