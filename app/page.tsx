import Hero from '@/components/Hero'
import ProfessionalSummary from '@/components/ProfessionalSummary'
import TechnicalSkills from '@/components/TechnicalSkills'
import ProfessionalExperience from '@/components/ProfessionalExperience'
import Education from '@/components/Education'
import ProjectHighlights from '@/components/ProjectHighlights'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <ProfessionalSummary />
      <TechnicalSkills />
      <ProfessionalExperience />
      <ProjectHighlights />
      <Education />
      <Footer />
    </main>
  )
}

