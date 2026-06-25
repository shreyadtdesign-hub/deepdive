'use client'

import { useEffect, useRef } from 'react'
import { useScrollStore } from '@/lib/store'

export default function Hero() {
  const copyRef = useRef<HTMLDivElement>(null)
  const cueRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Direct DOM mutation — no React re-renders at scroll framerate
    return useScrollStore.subscribe((state) => {
      const p = state.scrollProgress
      const copy = copyRef.current
      const cue  = cueRef.current
      if (!copy || !cue) return

      // Fade + lift copy over first 12% of progress
      const t = Math.min(1, p / 0.12)
      copy.style.opacity   = String(1 - t)
      copy.style.transform = `translateY(${-t * 48}px)`

      // Fade scroll cue faster (gone by 6%)
      const tc = Math.min(1, p / 0.06)
      cue.style.opacity = String(1 - tc)
    })
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-20 max-w-7xl mx-auto">

      {/* All readable copy in one ref'd div */}
      <div ref={copyRef} style={{ willChange: 'opacity, transform' }}>
        {/* Eyebrow */}
        <p className="font-ui text-xs tracking-[0.3em] uppercase text-glow mb-6">
          Creative Developer &amp; 3D Artist
        </p>

        {/* Headline */}
        <h1 className="font-display font-semibold text-foam leading-[1.05] text-[clamp(3rem,8vw,7.5rem)] max-w-4xl">
          We build things that live{' '}
          <em className="not-italic text-glow">beneath</em>{' '}
          the surface.
        </h1>

        {/* Sub-copy */}
        <p className="font-ui text-foam/50 text-lg md:text-xl mt-8 max-w-xl leading-relaxed">
          Immersive web experiences shaped by depth, light, and motion — for brands
          that dare to go deeper.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap gap-4 items-center">
          <a
            href="#work"
            className="font-ui text-sm tracking-wider uppercase px-7 py-3.5 rounded-full bg-coral text-foam hover:bg-coral/90 transition-colors duration-200"
          >
            See the work
          </a>
          <a
            href="#about"
            className="font-ui text-sm tracking-wider uppercase px-7 py-3.5 rounded-full border border-foam/20 text-foam/70 hover:border-foam/50 hover:text-foam transition-all duration-200"
          >
            About us
          </a>
        </div>
      </div>

      {/* Scroll cue — fades independently, faster */}
      <div
        ref={cueRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foam/30"
        style={{ willChange: 'opacity' }}
      >
        <span className="font-ui text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <span className="block w-px h-12 bg-gradient-to-b from-foam/30 to-transparent relative overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-full bg-glow/60 animate-scroll-line" />
        </span>
      </div>

    </section>
  )
}
