import { HomeMain } from "@/components/ui/home-main"
import Aside from "@/components/ui/aside"

export function HomeContent() {
  return (
    <div className="mt-4 flex flex-col gap-4 md:flex-row">
      <Aside />
      <HomeMain />
    </div>
  )
}
