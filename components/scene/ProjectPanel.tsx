'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { scrollRef } from '@/lib/store'

const CAM_Z_START  = 11
const CAM_Z_TRAVEL = 7.5   // 11 → 3.5 over full scroll
// Bell curve: peak opacity when camera is PEAK_DIST units ahead of the panel.
// This keeps the readable viewing distance just before the camera flies past,
// and avoids the CSS-3D "infinite size at horizon" when camera is exactly at panelZ.
const PEAK_DIST    = 1.5
const FADE_WIDTH   = 1.5   // fade range ±1.5 units around peak → visible from 0→3 units away

const ACCENT: Record<'coral' | 'glow', string> = {
  coral: '#E2784A',
  glow:  '#8FD3E8',
}

export interface PanelData {
  index:    number
  title:    string
  category: string
  accent:   'coral' | 'glow'
}

interface Props {
  data:     PanelData
  position: [number, number, number]
}

export default function ProjectPanel({ data, position }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const panelZ     = position[2]

  useFrame(() => {
    const el = wrapperRef.current
    if (!el) return

    const camZ = CAM_Z_START - scrollRef.value * CAM_Z_TRAVEL
    const dist = camZ - panelZ  // positive = camera hasn't reached panel yet

    // Visible only while camera is approaching (dist > 0); CSS-3D clips behind-camera panels.
    const opacity = dist > 0
      ? Math.max(0, 1 - Math.abs(dist - PEAK_DIST) / FADE_WIDTH)
      : 0
    el.style.opacity       = String(opacity)
    el.style.pointerEvents = opacity < 0.05 ? 'none' : 'auto'
  })

  const color = ACCENT[data.accent]

  return (
    <Html
      transform
      center
      position={position}
      distanceFactor={1}
      zIndexRange={[1, 5]}
    >
      <div
        ref={wrapperRef}
        style={{
          opacity:             0,
          willChange:          'opacity',
          width:               '300px',
          position:            'relative',
          background:          'rgba(4, 16, 26, 0.58)',
          backdropFilter:      'blur(16px) saturate(1.6)',
          WebkitBackdropFilter:'blur(16px) saturate(1.6)',
          border:              '1px solid rgba(234, 243, 241, 0.10)',
          borderRadius:        '16px',
          padding:             '26px 30px 34px',
          overflow:            'hidden',
          pointerEvents:       'none',
          userSelect:          'none',
          fontFamily:          'var(--font-space-grotesk), sans-serif',
          boxShadow:           `0 0 40px rgba(4, 16, 26, 0.4), inset 0 1px 0 rgba(234, 243, 241, 0.06)`,
        }}
      >
        {/* index */}
        <div style={{
          color,
          fontSize:       '10px',
          letterSpacing:  '0.28em',
          textTransform:  'uppercase',
          opacity:        0.75,
          marginBottom:   '16px',
          fontWeight:     500,
        }}>
          0{data.index}
        </div>

        {/* title */}
        <div style={{
          color:         '#EAF3F1',
          fontSize:      '38px',
          fontFamily:    'var(--font-fraunces), serif',
          fontWeight:    600,
          lineHeight:    1.0,
          marginBottom:  '10px',
          letterSpacing: '-0.015em',
        }}>
          {data.title}
        </div>

        {/* category */}
        <div style={{
          color:         'rgba(234,243,241,0.38)',
          fontSize:      '9px',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          marginBottom:  '26px',
          fontWeight:    500,
        }}>
          {data.category}
        </div>

        {/* CTA */}
        <div style={{
          display:       'flex',
          alignItems:    'center',
          gap:           '8px',
          color,
          fontSize:      '10px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          fontWeight:    500,
        }}>
          <span>View project</span>
          <span style={{ fontSize: '12px' }}>→</span>
        </div>

        {/* accent line bottom */}
        <div style={{
          position:   'absolute',
          bottom:      0,
          left:        '30px',
          right:       '30px',
          height:      '1px',
          background:  `linear-gradient(90deg, ${color}66, transparent)`,
        }} />

        {/* corner glow */}
        <div style={{
          position:     'absolute',
          top:           0,
          right:         0,
          width:         '90px',
          height:        '90px',
          background:    `radial-gradient(circle at 100% 0%, ${color}18, transparent 70%)`,
          borderRadius:  '0 16px 0 0',
          pointerEvents: 'none',
        }} />
      </div>
    </Html>
  )
}
