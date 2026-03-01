import { MiniProfile } from "@/components/assets/mini-profile"
import { NotesBox } from "@/components/assets/notes-box"
import { SidebarNav } from "./sidebar-nav"
import AsideGifs from "../assets/aside-gifs"
import { DateTime } from "../assets/date-time"

export default function HomePage() {
  return (
    <aside className="w-full md:w-56 shrink-0">
      <div className="space-y-4">
        <SidebarNav />
        <MiniProfile />
        <NotesBox />
        <DateTime />
        <AsideGifs />
      </div>
    </aside>
  )
}
