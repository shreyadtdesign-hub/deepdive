import SceneCanvas from '@/components/scene/SceneCanvas'
import Nav from '@/components/ui/Nav'
import Hero from '@/components/ui/Hero'
import HeroScrollWrapper from '@/components/ui/HeroScrollWrapper'
import DepthGauge from '@/components/ui/DepthGauge'
import Work from '@/components/ui/Work'
import About from '@/components/ui/About'
import Contact from '@/components/ui/Contact'
import Footer from '@/components/ui/Footer'

export default function Home() {
  return (
    <>
      {/* Layer 0 — fixed full-viewport WebGL canvas */}
      <SceneCanvas />

      {/* Layer 1 — DOM content */}
      <div className="relative z-10">
        <Nav />
        <DepthGauge />
        <main>
          {/* HeroScrollWrapper pins the hero for 4000px and scrubs progress into the store */}
          <HeroScrollWrapper>
            <Hero />
          </HeroScrollWrapper>
          <Work />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
