import { SectionShell } from "../ui/section-shell"

const projects = [
  {
    name: "pixel weather",
    desc: "a weather app with pixel art icons and retro vibes. shows your forecast in 8-bit style.",
    tags: ["react", "api", "pixel art"],
    link: "#",
    year: "2025",
  },
  {
    name: "webring generator",
    desc: "tool for creating and managing webrings. because the indie web deserves better navigation.",
    tags: ["node.js", "html", "community"],
    link: "#",
    year: "2024",
  },
  {
    name: "ascii art studio",
    desc: "browser-based editor for creating ascii art. draw with characters, export as text.",
    tags: ["canvas", "javascript", "creative"],
    link: "#",
    year: "2024",
  },
  {
    name: "retro guestbook",
    desc: "a guestbook widget any site can embed. old school vibes, modern tech under the hood.",
    tags: ["api", "web components", "nostalgia"],
    link: "#",
    year: "2023",
  },
  {
    name: "link garden",
    desc: "a curated collection of interesting corners of the internet. bookmarking with intention.",
    tags: ["curation", "static site", "links"],
    link: "#",
    year: "2023",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects">
      <SectionShell title="my work">
        <p className="text-xs text-muted-foreground font-mono mb-4">
          {"// some of the projects i made"}
        </p>
        <div className="space-y-3">
          {/* {projects.map((project) => (
          ))} */}
        </div>
      </SectionShell>
    </section>
  )
}
