import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import SolutionDemoSection from './components/SolutionDemoSection'
import PersonasSection from './components/PersonasSection'
import ArchitectureSection from './components/ArchitectureSection'
import ImpactSection from './components/ImpactSection'
import RoadmapSection from './components/RoadmapSection'
import FooterSection from './components/FooterSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#0E051B]">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionDemoSection />
          <PersonasSection />
          <ArchitectureSection />
          <ImpactSection />
          <RoadmapSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  )
}
