'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, MeshBasicMaterial, AdditiveBlending } from 'three'

interface ShaftConfig {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  baseOpacity: number
  pulseSpeed: number
  pulsePhase: number
}

const SHAFT_CONFIGS: ShaftConfig[] = [
  {
    position: [-4, 3, -6],
    rotation: [0.1, 0.15, -0.28],
    scale: [1.2, 9, 1],
    baseOpacity: 0.055,
    pulseSpeed: 0.38,
    pulsePhase: 0,
  },
  {
    position: [2, 4, -8],
    rotation: [0.05, -0.1, 0.2],
    scale: [0.9, 11, 1],
    baseOpacity: 0.045,
    pulseSpeed: 0.45,
    pulsePhase: 1.2,
  },
  {
    position: [-1, 2.5, -5],
    rotation: [0, 0.08, -0.12],
    scale: [0.7, 8, 1],
    baseOpacity: 0.06,
    pulseSpeed: 0.3,
    pulsePhase: 2.4,
  },
  {
    position: [5, 3.5, -7],
    rotation: [0.08, -0.2, 0.18],
    scale: [1.0, 10, 1],
    baseOpacity: 0.04,
    pulseSpeed: 0.52,
    pulsePhase: 0.8,
  },
  {
    position: [-6, 4, -9],
    rotation: [-0.05, 0.12, -0.35],
    scale: [1.4, 12, 1],
    baseOpacity: 0.035,
    pulseSpeed: 0.41,
    pulsePhase: 3.1,
  },
  {
    position: [0.5, 5, -10],
    rotation: [0.12, 0.0, 0.06],
    scale: [1.6, 14, 1],
    baseOpacity: 0.03,
    pulseSpeed: 0.28,
    pulsePhase: 1.7,
  },
]

function Shaft({ cfg }: { cfg: ShaftConfig }) {
  const meshRef = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const mat = meshRef.current.material as MeshBasicMaterial
    // Sine pulse: oscillates ±30% around base opacity
    mat.opacity = cfg.baseOpacity * (0.7 + 0.3 * Math.sin(t * cfg.pulseSpeed + cfg.pulsePhase))
  })

  return (
    <mesh
      ref={meshRef}
      position={cfg.position}
      rotation={cfg.rotation}
      scale={cfg.scale}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        color="#8FD3E8"
        transparent
        opacity={cfg.baseOpacity}
        blending={AdditiveBlending}
        depthWrite={false}
        side={2} // DoubleSide
      />
    </mesh>
  )
}

export default function LightShafts() {
  return (
    <>
      {SHAFT_CONFIGS.map((cfg, i) => (
        <Shaft key={i} cfg={cfg} />
      ))}
    </>
  )
}
