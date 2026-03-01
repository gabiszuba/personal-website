import { BooksSection } from "@/components/assets/books-section"
import { StarBackground } from "@/components/ui/star-bg"
import Link from "next/link"

export default function LibraryPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground relative">
      <StarBackground />
      <div className="relative z-10 max-w-5xl mx-auto px-3 md:px-6 py-6">
        <div className="border-2 border-border bg-card/70 overflow-hidden p-3 md:p-4">
          <div className="mb-4 border border-border bg-card/80 p-4 md:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground">
                  {"~/library"}
                </p>
                <h1 className="font-mono text-2xl! font-bold text-primary md:text-5xl!">
                  reading log
                </h1>
              </div>
              <Link
                href="/"
                className="inline-flex w-fit items-center border border-primary/40 px-3 py-2 text-xs font-mono text-accent hover:bg-muted/40"
              >
                {"<- back home"}
              </Link>
            </div>
          </div>
          <BooksSection />
        </div>
      </div>
    </div>
  )
}
