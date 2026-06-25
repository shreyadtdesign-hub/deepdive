import ProjectCard from './ProjectCard'

const projects = [
  {
    title: 'Float',
    category: 'Brand Identity / Web',
    year: '2024',
    tags: ['R3F', 'GSAP', 'Next.js'],
    accent: 'glow' as const,
  },
  {
    title: 'Oceanika',
    category: 'E-Commerce / 3D',
    year: '2024',
    tags: ['Three.js', 'Shopify', 'WebGL'],
    accent: 'coral' as const,
  },
  {
    title: 'Deep Dive',
    category: 'Documentary / Interactive',
    year: '2023',
    tags: ['WebGL', 'D3.js', 'Motion'],
    accent: 'glow' as const,
  },
  {
    title: 'Current',
    category: 'SaaS Dashboard / UI',
    year: '2023',
    tags: ['React', 'Framer', 'Figma'],
    accent: 'coral' as const,
  },
]

export default function Work() {
  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
        <div>
          <p className="font-ui text-xs tracking-[0.3em] uppercase text-glow mb-4">
            Selected Work
          </p>
          <h2 className="font-display text-foam font-semibold text-[clamp(2rem,5vw,4rem)] leading-tight">
            Projects that dove in<br className="hidden md:block" /> headfirst.
          </h2>
        </div>
        <a
          href="#"
          className="font-ui text-sm tracking-widest uppercase text-foam/40 hover:text-foam transition-colors duration-200 self-start md:self-end pb-1 border-b border-foam/20 hover:border-foam/50"
        >
          View all work
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} index={i} {...p} />
        ))}
      </div>
    </section>
  )
}
