'use client'

import ProjectPanel, { PanelData } from './ProjectPanel'

// X offsets ≤±0.3 to remain on-screen at peak-viewing distance (1.5 THREE units ahead).
// Panels alternate left/right for visual rhythm.
const PANELS: Array<{ data: PanelData; position: [number, number, number] }> = [
  {
    data:     { index: 1, title: 'Float',     category: 'Brand Identity / Web',       accent: 'glow'  },
    position: [-0.3,  0.2,  9.0],
  },
  {
    data:     { index: 2, title: 'Oceanika',  category: 'E-Commerce / 3D',             accent: 'coral' },
    position: [ 0.3, -0.2,  7.5],
  },
  {
    data:     { index: 3, title: 'Deep Dive', category: 'Documentary / Interactive',   accent: 'glow'  },
    position: [-0.3,  0.3,  6.0],
  },
  {
    data:     { index: 4, title: 'Current',   category: 'SaaS Dashboard / UI',         accent: 'coral' },
    position: [ 0.3, -0.2,  4.5],
  },
]

export default function ProjectPanels() {
  return (
    <>
      {PANELS.map((p, i) => (
        <ProjectPanel key={i} data={p.data} position={p.position} />
      ))}
    </>
  )
}
