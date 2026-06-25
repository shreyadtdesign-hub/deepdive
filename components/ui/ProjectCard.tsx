interface ProjectCardProps {
  index: number
  title: string
  category: string
  year: string
  tags: string[]
  accent?: 'coral' | 'glow'
}

export default function ProjectCard({
  index,
  title,
  category,
  year,
  tags,
  accent = 'glow',
}: ProjectCardProps) {
  const accentClass = accent === 'coral' ? 'text-coral' : 'text-glow'
  const borderClass = accent === 'coral' ? 'group-hover:border-coral/40' : 'group-hover:border-glow/40'
  const dotClass = accent === 'coral' ? 'bg-coral' : 'bg-glow'

  return (
    <article className={`group relative flex flex-col border border-foam/8 rounded-2xl overflow-hidden bg-abyss hover:bg-abyss/80 transition-all duration-300 ${borderClass}`}>
      {/* Placeholder image area */}
      <div className="relative aspect-[4/3] bg-ink overflow-hidden">
        {/* Subtle gradient stand-in */}
        <div className={`absolute inset-0 opacity-20 ${accent === 'coral' ? 'bg-gradient-to-br from-coral/30 to-ink' : 'bg-gradient-to-br from-glow/20 to-ink'}`} />
        {/* Grid lines decoration */}
        <svg
          className="absolute inset-0 w-full h-full text-foam/5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id={`grid-${index}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${index})`} />
        </svg>

        {/* Index badge */}
        <span className={`absolute top-4 left-4 font-ui text-xs tracking-widest uppercase ${accentClass} opacity-60`}>
          0{index + 1}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-6 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl md:text-3xl text-foam font-medium leading-tight group-hover:text-foam transition-colors">
            {title}
          </h3>
          <span className="font-ui text-xs text-foam/30 mt-1 shrink-0">{year}</span>
        </div>

        <p className="font-ui text-sm tracking-widest uppercase text-foam/40">{category}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-ui text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border border-foam/10 text-foam/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover arrow */}
      <div className={`absolute bottom-6 right-6 w-8 h-8 rounded-full border ${accent === 'coral' ? 'border-coral/40 text-coral' : 'border-glow/40 text-glow'} flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200`}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </article>
  )
}
