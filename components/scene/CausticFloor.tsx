'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, CanvasTexture, RepeatWrapping, NearestFilter } from 'three'

const TEX_SIZE = 256

function buildNoiseTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = TEX_SIZE
  canvas.height = TEX_SIZE
  const ctx = canvas.getContext('2d')!

  // Layer several octaves of random noise via small circles to get a
  // caustic-like blob pattern
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE)

  const RNG = () => Math.random()

  // Base blobs
  for (let i = 0; i < 180; i++) {
    const x = RNG() * TEX_SIZE
    const y = RNG() * TEX_SIZE
    const r = 4 + RNG() * 20
    const grd = ctx.createRadialGradient(x, y, 0, x, y, r)
    grd.addColorStop(0, `rgba(143,211,232,${0.12 + RNG() * 0.18})`)
    grd.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grd
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Fine veins — brighter, narrower
  for (let i = 0; i < 60; i++) {
    const x = RNG() * TEX_SIZE
    const y = RNG() * TEX_SIZE
    const r = 1.5 + RNG() * 5
    const grd = ctx.createRadialGradient(x, y, 0, x, y, r)
    grd.addColorStop(0, `rgba(226,120,74,${0.08 + RNG() * 0.12})`)
    grd.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = grd
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  const tex = new CanvasTexture(canvas)
  tex.wrapS = RepeatWrapping
  tex.wrapT = RepeatWrapping
  tex.repeat.set(4, 4)
  tex.minFilter = NearestFilter
  return tex
}

export default function CausticFloor() {
  const meshRef = useRef<Mesh>(null)
  // Build texture lazily on the client — CanvasTexture needs document
  const texture = useMemo(() => buildNoiseTexture(), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // Drift UVs in two axes at slightly different speeds for shimmery look
    texture.offset.set(t * 0.018, t * 0.011)
    texture.needsUpdate = false // offset change doesn't need flag, just update offset
  })

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -5.5, 0]}
    >
      <planeGeometry args={[60, 60, 1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </mesh>
  )
}
