'use client'

import { useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { FogExp2, Color } from 'three'
import { scrollRef } from '@/lib/store'
import Bubbles from './Bubbles'
import LightShafts from './LightShafts'
import CausticFloor from './CausticFloor'
import Fish from './Fish'
import ProjectPanels from './ProjectPanels'

const FOG_COLOR   = '#04101A'
const FOG_DENSITY = 0.035

// Camera start / end values
const CAM_Z_START = 11
const CAM_Z_END   = 3.5   // dolly forward ~7.5 units
const CAM_Y_START = 1.2
const CAM_Y_END   = 0.3   // slight descent
const FOG_START   = 0.035
const FOG_END     = 0.085  // thickens as you dive

function SceneSetup() {
  const { scene, camera } = useThree()

  useEffect(() => {
    scene.fog        = new FogExp2(FOG_COLOR, FOG_DENSITY)
    scene.background = new Color(FOG_COLOR)
    camera.position.set(0, CAM_Y_START, CAM_Z_START)
    camera.lookAt(0, 0, 0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <ambientLight intensity={0.4} color="#8FD3E8" />
      <directionalLight position={[5, 8, 4]} intensity={1.2} color="#EAF3F1" castShadow={false} />
    </>
  )
}

// Reads scrollRef every frame and drives camera + fog.
// scrollRef is a plain JS object — zero React/Zustand involvement in the render loop.
function ScrollEffects() {
  const { camera, scene } = useThree()

  useFrame(() => {
    const p = scrollRef.value

    // Dolly forward + gentle descent
    camera.position.z = CAM_Z_START - p * (CAM_Z_START - CAM_Z_END)
    camera.position.y = CAM_Y_START - p * (CAM_Y_START - CAM_Y_END)

    // Fog thickens with depth
    if (scene.fog instanceof FogExp2) {
      scene.fog.density = FOG_START + p * (FOG_END - FOG_START)
    }
  })

  return null
}

export default function Scene() {
  return (
    <Canvas
      camera={{ fov: 55, near: 0.1, far: 200, position: [0, CAM_Y_START, CAM_Z_START] }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <SceneSetup />
      <ScrollEffects />
      <CausticFloor />
      <LightShafts />
      <Bubbles />
      <Fish startT={0.00} speed={0.038} scale={0.90} />
      <Fish startT={0.35} speed={0.042} scale={1.00} />
      <Fish startT={0.68} speed={0.034} scale={0.80} />
      <ProjectPanels />
    </Canvas>
  )
}
