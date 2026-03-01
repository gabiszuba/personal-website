import { AboutSection } from "@/components/assets/about-section"
import { MusicSection } from "@/components/assets/music-section"
import { ProjectsSection } from "@/components/assets/projects-section"
import { SiteFooter } from "@/components/assets/site-footer"
import { SkillsSection } from "@/components/assets/skills-section"

export function HomeMain() {
  return (
    <main className="space-y-6">
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <MusicSection />
      <SiteFooter />
    </main>
  )
}
