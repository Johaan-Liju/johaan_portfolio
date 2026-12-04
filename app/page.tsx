import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { TechLoop } from '@/components/tech-loop'
import { AboutSection } from '@/components/about-section'
import { SkillsSection } from '@/components/skills-section'
import  Achievements  from '@/components/achievements'
import { ExperienceSection } from '@/components/experience-section'
import { ProjectsSection } from '@/components/projects-section'
import { ContactSection } from '@/components/contact-section'
import ClickSpark from '@/components/reactbits/click-spark'

export default function Home() {
  return (
    <ClickSpark sparkColor={['#2ee6a6', '#ff3b5c']} sparkCount={10} sparkRadius={28} sparkSize={12}>
      <main className="bg-background">
        <Navigation />
        <HeroSection />
        <TechLoop />
        <AboutSection />
        <SkillsSection />
        <Achievements />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        <footer className="dark bg-background py-8 px-6 border-t border-border">
          <div className="max-w-5xl mx-auto text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Johaan Liju James</p>
          </div>
        </footer>
      </main>
    </ClickSpark>
  )
}
