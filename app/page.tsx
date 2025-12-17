import { SplineHero } from "@/components/spline-hero"
import { NavBar } from "@/components/nav-bar"
import { AboutSection } from "@/components/about-section"
import { EducationSection } from "@/components/education-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { AchievementsSection } from "@/components/achievements-section"
import { PositionsSection } from "@/components/positions-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <NavBar />
      <SplineHero />
      <AboutSection />
      <EducationSection />
      <ProjectsSection />
      <SkillsSection />
      <AchievementsSection />
      <PositionsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
