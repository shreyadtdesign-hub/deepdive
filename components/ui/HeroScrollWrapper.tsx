'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollStore } from '@/lib/store'

gsap.registerPlugin(ScrollTrigger)

export default function HeroScrollWrapper({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const setScrollProgress = useScrollStore((s) => s.setScrollProgress)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=4000',
      pin: true,
      pinSpacing: true,
      scrub: true,
      onUpdate: (self) => setScrollProgress(self.progress),
    })

    return () => {
      st.kill()
      setScrollProgress(0)
    }
  }, [setScrollProgress])

  return <div ref={ref}>{children}</div>
}
