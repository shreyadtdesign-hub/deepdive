'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points } from 'three'

const COUNT = 280
const SPREAD_X = 22
const SPREAD_Z = 18
const FLOOR_Y = -6
const CEILING_Y = 14
const HEIGHT = CEILING_Y - FLOOR_Y

export default function Bubbles() {
  const ref = useRef<Points>(null)

  // Initial positions, random speeds, random horizontal drift phase
  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const speeds = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * SPREAD_X
      positions[i * 3 + 1] = FLOOR_Y + Math.random() * HEIGHT
      positions[i * 3 + 2] = (Math.random() - 0.5) * SPREAD_Z - 2
      speeds[i] = 0.012 + Math.random() * 0.022
      phases[i] = Math.random() * Math.PI * 2
    }

    return { positions, speeds, phases }
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    const t = clock.getElapsedTime()

    for (let i = 0; i < COUNT; i++) {
      // Rise
      pos[i * 3 + 1] += speeds[i]
      // Gentle sine sway on X
      pos[i * 3 + 0] += Math.sin(t * 0.4 + phases[i]) * 0.003

      // Loop back to floor when above ceiling
      if (pos[i * 3 + 1] > CEILING_Y) {
        pos[i * 3 + 1] = FLOOR_Y
        pos[i * 3 + 0] = (Math.random() - 0.5) * SPREAD_X
        pos[i * 3 + 2] = (Math.random() - 0.5) * SPREAD_Z - 2
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8FD3E8"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}
