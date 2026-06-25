import { create } from 'zustand'

interface ScrollStore {
  scrollProgress: number
  setScrollProgress: (p: number) => void
}

// Plain mutable ref — read by R3F useFrame callbacks without any React/Zustand
// involvement in the render loop. Written in sync with the Zustand store.
export const scrollRef = { value: 0 }

export const useScrollStore = create<ScrollStore>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (p) => {
    scrollRef.value = p
    set({ scrollProgress: p })
  },
}))
