import { HomeContent } from "@/components/assets/home-content"
import { SiteHeader } from "@/components/assets/site-header"
import { StarBackground } from "@/components/ui/star-bg"

export default function HomePage() {
  return (
    <div className="min-h-screen text-foreground">
      <StarBackground />
      <div className="relative z-10 max-w-5xl mx-auto px-3 md:px-6 py-6">
        <div className="border-2 border-border bg-card/70 overflow-hidden p-3 md:p-4">
          <SiteHeader />
          <HomeContent />
        </div>
      </div>
    </div>
  )
}
