const socials = [
  { label: 'Twitter / X', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Dribbble', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
      {/* Section separator */}
      <div className="h-px bg-foam/8 mb-24" />

      <div className="flex flex-col items-center text-center gap-10">
        <p className="font-ui text-xs tracking-[0.3em] uppercase text-glow">
          Let&rsquo;s work together
        </p>

        <h2 className="font-display text-foam font-semibold text-[clamp(2.5rem,7vw,6rem)] leading-[1.05] max-w-3xl">
          Ready to go<br />
          <em className="not-italic text-coral">deeper?</em>
        </h2>

        <p className="font-ui text-foam/50 text-lg max-w-md leading-relaxed">
          Tell us about your project and we&rsquo;ll get back within 24 hours.
        </p>

        {/* Email link */}
        <a
          href="mailto:hello@aqua.studio"
          className="group font-display text-2xl md:text-4xl text-foam hover:text-glow transition-colors duration-300 border-b border-foam/20 hover:border-glow/50 pb-1"
        >
          hello@aqua.studio
          <span className="inline-block ml-3 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
            →
          </span>
        </a>

        {/* Social row */}
        <div className="flex flex-wrap justify-center gap-6 mt-4">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-ui text-xs tracking-widest uppercase text-foam/30 hover:text-foam/70 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
