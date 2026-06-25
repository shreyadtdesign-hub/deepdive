'use client'

import { useEffect, useRef } from 'react'
import { useScrollStore } from '@/lib/store'

const MARKS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// Max depth shown at full scroll progress
const MAX_DEPTH = 100

export default function DepthGauge() {
  const fillRef = useRef<HTMLSpanElement>(null)
  const dotRef  = useRef<HTMLSpanElement>(null)
  const numRef  = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    return useScrollStore.subscribe((state) => {
      const p = state.scrollProgress
      const pct   = p * 100
      const depth = Math.round(p * MAX_DEPTH)

      if (fillRef.current) fillRef.current.style.height = `${pct}%`
      if (dotRef.current)  dotRef.current.style.top     = `${pct}%`
      if (numRef.current)  numRef.current.textContent   = String(depth)
    })
  }, [])

  return (
    <aside
      aria-label="Depth gauge"
      className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-0"
    >
      <span className="font-ui text-[9px] tracking-[0.2em] uppercase text-foam/25 mb-3">
        0m
      </span>

      {/* Track */}
      <div className="relative w-px h-48 bg-foam/10 rounded-full overflow-visible">
        {/* Tick marks */}
        {MARKS.map((m) => (
          <span
            key={m}
            style={{ top: `${m}%` }}
            className="absolute right-full mr-1.5 w-1.5 h-px bg-foam/20"
          />
        ))}

        {/* Fill — driven by ref */}
        <span
          ref={fillRef}
          style={{ height: '0%' }}
          className="absolute top-0 inset-x-0 bg-gradient-to-b from-glow/70 to-glow/20 rounded-full transition-none"
        />

        {/* Indicator dot — driven by ref */}
        <span
          ref={dotRef}
          style={{ top: '0%' }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-glow shadow-[0_0_8px_2px_rgba(143,211,232,0.45)]"
        />
      </div>

      {/* Depth readout */}
      <div className="mt-3 flex flex-col items-center gap-0.5">
        <span ref={numRef} className="font-display text-glow text-sm leading-none">
          0
        </span>
        <span className="font-ui text-[9px] tracking-[0.2em] uppercase text-foam/25">m</span>
      </div>
    </aside>
  )
}
