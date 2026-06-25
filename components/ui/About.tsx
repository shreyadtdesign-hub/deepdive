const skills = [
  'React / Next.js',
  'Three.js / R3F',
  'GSAP',
  'Framer Motion',
  'WebGL / GLSL',
  'TypeScript',
  'Figma',
  'Node.js',
  'Blender',
  'Creative Direction',
]

export default function About() {
  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left col */}
        <div>
          <p className="font-ui text-xs tracking-[0.3em] uppercase text-glow mb-4">About</p>
          <h2 className="font-display text-foam font-semibold text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8">
            Built from curiosity,<br /> refined by craft.
          </h2>

          {/* Decorative rule */}
          <div className="flex items-center gap-4 mb-8">
            <span className="block w-8 h-px bg-coral" />
            <span className="block flex-1 h-px bg-foam/8" />
          </div>

          <div className="font-ui text-foam/60 text-base md:text-lg leading-relaxed space-y-5 max-w-lg">
            <p>
              We&rsquo;re a small studio obsessed with the space where design, code, and
              storytelling converge. Every project starts with a question: what would it
              feel like if this lived in three dimensions?
            </p>
            <p>
              From bespoke brand identities to full-stack interactive experiences, we
              bring the same rigour to a 60fps scroll animation as to a pixel-perfect
              type hierarchy.
            </p>
          </div>
        </div>

        {/* Right col */}
        <div className="flex flex-col gap-10">
          {/* Stat row */}
          <div className="grid grid-cols-3 gap-6 pt-2">
            {[
              { value: '7+', label: 'Years' },
              { value: '40+', label: 'Projects' },
              { value: '18', label: 'Awards' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-display text-foam text-4xl font-semibold leading-none">
                  {value}
                </span>
                <span className="font-ui text-foam/40 text-xs tracking-widest uppercase">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-foam/8" />

          {/* Skill tags */}
          <div>
            <p className="font-ui text-xs tracking-[0.25em] uppercase text-foam/30 mb-5">
              Capabilities
            </p>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <span
                  key={s}
                  className="font-ui text-xs tracking-wider uppercase px-3 py-1.5 rounded-full border border-foam/12 text-foam/55 hover:border-glow/40 hover:text-glow transition-all duration-200 cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
