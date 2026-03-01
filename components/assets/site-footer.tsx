import Image from "next/image"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-8 space-y-6">
      <div className="border border-border bg-card/50 p-3 text-center">
        <div className="flex items-center justify-center gap-4 font-mono text-sm">
          <Link href="#" className="retro-link">{"<< prev"}</Link>
          <span className="text-primary">{"[ random ]"}</span>
          <Link href="#" className="retro-link">{"next >>"}</Link>
        </div>
      </div>

      <div className="text-center space-y-1 pb-6">
        <Image
          src={"/images/website.gif"}
          alt={"Prize winning website"}
          className="block mx-auto"
          width={60}
          height={40}
          unoptimized
        />
        <p className="mt-4 text-xs text-muted-foreground font-mono">
          © 2026 - {new Date().getFullYear()} | All rights reserved
        </p>
      </div>
    </footer>
  )
}
