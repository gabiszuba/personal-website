import Image from "next/image"
import Link from "next/link"

const navItems = [
  { label: "about-me", href: "#about" },
  { label: "my-work", href: "#projects" },
  { label: "library", href: "/library" },
  { label: "music", href: "/music" },
  { label: "skills", href: "#skills" },
]

export function SidebarNav() {
  return (
    <nav className="border-2 border-border bg-card/80 p-3 font-mono text-sm" aria-label="Site navigation">

      <select className="text-background mb-4 w-full" defaultValue="English">
        <option value="English">{"English"}</option>
        <option value="Portuguese">{"Portuguese (soon)"}</option>
      </select>


      <p className="text-muted-foreground text-xs">{"~/site-map"}</p>

      {navItems.map((item, index) => {
        const isLast = index === navItems.length - 1
        const content = (
          <>
            <span className="tree-glyph text-accent">{isLast ? "└──" : "├──"}</span>
            <span className="group-hover:underline">{item.label}</span>
          </>
        )

        if (item.href.startsWith("/")) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2 py-1 text-accent hover:text-primary transition-none"
            >
              {content}
            </Link>
          )
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-2 py-1 text-accent hover:text-primary transition-none"
          >
            {content}
          </Link>
        )
      })}
      <div className="mt-3 border-2 border-border bg-background/40 p-2">
        <Image
          src="/images/welcome_internet.gif"
          alt="Sidebar gif"
          width={160}
          height={120}
          unoptimized
          className="w-full h-auto"
        />
      </div>
      <div className="mt-3 pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground font-mono">
          {"last updated:"}<br />
          {"mar. 2026"}
        </p>
      </div>
    </nav>
  )
}
