'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Group,
  Mesh,
  CatmullRomCurve3,
  Vector2,
  Vector3,
  DoubleSide,
} from 'three'
import { scrollRef } from '@/lib/store'

// ─── swim path (shared across all instances) ────────────────────────────────
// Positioned in front of the camera [0, 1.2, 11], in the visible fog window.
// Closed loop so fish swim forever without a reset seam.
const SWIM_PATH = new CatmullRomCurve3(
  [
    new Vector3(-7,  1.4, -2),
    new Vector3(-4,  2.8, -6),
    new Vector3( 0,  0.6, -7),
    new Vector3( 5,  2.2, -5),
    new Vector3( 7,  1.0, -1),
    new Vector3( 3,  3.0,  1),
    new Vector3(-2,  1.6,  0),
    new Vector3(-6,  0.4, -0.5),
  ],
  true,        // closed
  'catmullrom',
  0.5,
)

// ─── body profile ───────────────────────────────────────────────────────────
// Vector2(radius, y_along_axis).
// y = −1.0  →  nose tip   (after rotation.x = −π/2 → local z = +1)
// y = +1.0  →  tail base  (after rotation.x = −π/2 → local z = −1)
const BODY_PROFILE: Vector2[] = [
  new Vector2(0.000, -1.00), // nose tip
  new Vector2(0.048, -0.93),
  new Vector2(0.130, -0.80),
  new Vector2(0.205, -0.58), // head swell
  new Vector2(0.235, -0.30), // max girth
  new Vector2(0.225,  0.00), // mid-belly
  new Vector2(0.190,  0.25),
  new Vector2(0.135,  0.50),
  new Vector2(0.072,  0.73),
  new Vector2(0.026,  0.89),
  new Vector2(0.008,  0.97),
  new Vector2(0.000,  1.00), // tail base
]

// ─── constant — fish's own forward axis (nose direction) ────────────────────
const FISH_FWD = new Vector3(0, 0, 1)

// ─── props ───────────────────────────────────────────────────────────────────
interface FishProps {
  startT?: number  // 0–1, starting position on curve
  speed?: number   // curve-param units per second
  scale?: number   // uniform scale
}

export default function Fish({ startT = 0, speed = 0.038, scale = 1 }: FishProps) {
  // movement
  const rootRef   = useRef<Group>(null)
  const tRef      = useRef(startT)
  const tmpVec    = useRef(new Vector3())  // per-instance scratch — never shared

  // tail chain refs
  const tail1Ref  = useRef<Group>(null)
  const tail2Ref  = useRef<Group>(null)
  const tail3Ref  = useRef<Group>(null)

  // pectoral fin refs
  const lFinRef   = useRef<Mesh>(null)
  const rFinRef   = useRef<Mesh>(null)

  useFrame(({ clock }, delta) => {
    const root = rootRef.current
    if (!root) return
    const t = clock.getElapsedTime()

    // ── advance along curve ────────────────────────────────────────────────
    tRef.current = (tRef.current + delta * speed) % 1

    // Scroll adds an offset so fish rush ahead as the camera dives.
    const scroll = scrollRef.value
    const curveT = (tRef.current + scroll * 0.45) % 1

    // ── position ──────────────────────────────────────────────────────────
    root.position.copy(SWIM_PATH.getPoint(curveT))

    // ── orientation: align nose (+Z) to tangent ───────────────────────────
    SWIM_PATH.getTangent(curveT, tmpVec.current)
    root.quaternion.setFromUnitVectors(FISH_FWD, tmpVec.current)

    // ── tail whip ─────────────────────────────────────────────────────────
    // Each group lags behind its parent by ~0.55 rad phase.
    // Amplitude grows tip-ward so the end snaps hardest.
    const freq = 3.4
    const base = t * freq + startT * Math.PI * 2  // offset avoids sync between fish
    if (tail1Ref.current) tail1Ref.current.rotation.y = Math.sin(base)        * 0.18
    if (tail2Ref.current) tail2Ref.current.rotation.y = Math.sin(base - 0.55) * 0.36
    if (tail3Ref.current) tail3Ref.current.rotation.y = Math.sin(base - 1.15) * 0.60

    // ── pectoral flap ─────────────────────────────────────────────────────
    const flap = Math.sin(t * 2.6 + startT * Math.PI * 2) * 0.30
    if (lFinRef.current) lFinRef.current.rotation.z = -0.50 + flap
    if (rFinRef.current) rFinRef.current.rotation.z =  0.50 - flap
  })

  return (
    <group ref={rootRef} scale={scale}>

      {/* ── body ──────────────────────────────────────────────────────────── */}
      {/* rotation.x −π/2 turns the lathe's Y axis into local Z,             */}
      {/* placing the nose at z=+1 and tail base at z=−1.                    */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <latheGeometry args={[BODY_PROFILE, 14]} />
        <meshPhongMaterial
          color="#2B9DB5"
          specular="#8FD3E8"
          shininess={90}
          emissive="#082830"
        />
      </mesh>

      {/* ── left eye ──────────────────────────────────────────────────────── */}
      <mesh position={[0.155, 0.075, 0.775]}>
        <sphereGeometry args={[0.038, 8, 6]} />
        <meshBasicMaterial color="#030A0E" />
      </mesh>
      {/* glint */}
      <mesh position={[0.170, 0.088, 0.800]}>
        <sphereGeometry args={[0.013, 5, 5]} />
        <meshBasicMaterial color="#C8E8F0" />
      </mesh>

      {/* ── dorsal fin ────────────────────────────────────────────────────── */}
      {/* rotation.y π/2 puts the plane in the YZ plane → vertical, along Z  */}
      <mesh position={[0, 0.245, 0.12]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.82, 0.28]} />
        <meshPhongMaterial
          color="#50C0D5"
          transparent
          opacity={0.70}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* ── left pectoral fin ─────────────────────────────────────────────── */}
      <mesh ref={lFinRef} position={[0.235, -0.04, 0.30]} rotation={[0.25, -0.30, -0.50]}>
        <planeGeometry args={[0.54, 0.22]} />
        <meshPhongMaterial
          color="#50C0D5"
          transparent
          opacity={0.78}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* ── right pectoral fin ────────────────────────────────────────────── */}
      <mesh ref={rFinRef} position={[-0.235, -0.04, 0.30]} rotation={[0.25, 0.30, 0.50]}>
        <planeGeometry args={[0.54, 0.22]} />
        <meshPhongMaterial
          color="#50C0D5"
          transparent
          opacity={0.78}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* ── ventral fin ───────────────────────────────────────────────────── */}
      <mesh position={[0, -0.235, 0.0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.40, 0.18]} />
        <meshPhongMaterial
          color="#50C0D5"
          transparent
          opacity={0.60}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* TAIL CHAIN                                                          */}
      {/* Each <group> pivots at its own origin (the joint).                 */}
      {/* The mesh inside is offset −Z so it hangs "behind" the joint,       */}
      {/* giving the lever-arm that makes rotation look like a whip.         */}
      {/* ════════════════════════════════════════════════════════════════════ */}

      {/* joint 1 — attaches at body tail base (z = −1.0) */}
      <group ref={tail1Ref} position={[0, 0, -1.00]}>
        <mesh position={[0, 0, -0.22]}>
          <planeGeometry args={[0.38, 0.44]} />
          <meshPhongMaterial
            color="#3CBACA"
            transparent
            opacity={0.92}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* joint 2 — hangs at the far end of segment 1 */}
        <group ref={tail2Ref} position={[0, 0, -0.44]}>
          <mesh position={[0, 0, -0.20]}>
            <planeGeometry args={[0.50, 0.42]} />
            <meshPhongMaterial
              color="#3CBACA"
              transparent
              opacity={0.92}
              side={DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* joint 3 — caudal fin fork */}
          <group ref={tail3Ref} position={[0, 0, -0.40]}>
            {/* upper lobe */}
            <mesh position={[0,  0.17, -0.18]} rotation={[ 0.42, 0, 0]}>
              <planeGeometry args={[0.60, 0.36]} />
              <meshPhongMaterial
                color="#3CBACA"
                transparent
                opacity={0.88}
                side={DoubleSide}
                depthWrite={false}
              />
            </mesh>
            {/* lower lobe */}
            <mesh position={[0, -0.17, -0.18]} rotation={[-0.42, 0, 0]}>
              <planeGeometry args={[0.60, 0.36]} />
              <meshPhongMaterial
                color="#3CBACA"
                transparent
                opacity={0.88}
                side={DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>

        </group>
      </group>

    </group>
  )
}
