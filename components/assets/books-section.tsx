"use client"

import { startTransition, useEffect, useState } from "react"

import { booksRead, currentlyReading } from "@/data/books"

import { SectionShell } from "../ui/section-shell"

type CoverResult = {
  key: string
  title: string
  author: string
  year: number | null
  coverUrl: string | null
}

function CoverPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-32 w-24 shrink-0 items-center justify-center border border-border bg-muted/30 p-2 text-center">
      <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

export function BooksSection() {
  const currentYear = new Date().getFullYear()
  const [loggedCovers, setLoggedCovers] = useState<Record<string, CoverResult | null>>({})

  useEffect(() => {
    let isMounted = true

    async function loadLoggedCovers() {
      const coverEntries = await Promise.all(
        booksRead.map(async (book) => {
          try {
            const response = await fetch(
              `/api/book-covers?q=${encodeURIComponent(book.query)}&limit=1`
            )

            if (!response.ok) {
              return [book.query, null] as const
            }

            const data = (await response.json()) as { items?: CoverResult[] }
            return [book.query, data.items?.[0] ?? null] as const
          } catch {
            return [book.query, null] as const
          }
        })
      )

      if (!isMounted) {
        return
      }

      startTransition(() => {
        setLoggedCovers(Object.fromEntries(coverEntries))
      })
    }

    loadLoggedCovers()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section id="library">
      <SectionShell title="library">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1 border border-border bg-card/70 p-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-mono">
                {`// books i read in ${currentYear}`}
              </p>
              <h3 className="font-mono text-xl! font-bold text-foreground">
                yearly reading log
              </h3>
              <p className="mt-2 text-xs font-mono text-accent">
                {`currently reading: ${currentlyReading.title} by ${currentlyReading.author}`}
              </p>
            </div>
            <p className="text-xs font-mono text-accent">
              {`${booksRead.length} books logged`}
            </p>
          </div>

          <div className="grid gap-3">
            {booksRead.map((book, index) => {
              const cover = loggedCovers[book.query]
              const hasLoadedCover = Object.prototype.hasOwnProperty.call(
                loggedCovers,
                book.query
              )

              return (
                <article
                  key={`${book.title}-${book.author}`}
                  className="border border-border bg-card/70 p-4"
                >
                  <div className="flex items-start gap-4">
                    {cover?.coverUrl ? (
                      <img
                        src={cover.coverUrl}
                        alt={`Cover of ${book.title}`}
                        className="h-32 w-24 shrink-0 border border-border object-cover"
                      />
                    ) : (
                      <CoverPlaceholder
                        label={hasLoadedCover ? "no cover found" : "loading cover"}
                      />
                    )}

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[11px] font-mono text-primary">
                            {`0${index + 1}`.slice(-2)}
                          </p>
                          <h4 className="font-mono text-base font-bold text-foreground">
                            {book.title}
                          </h4>
                          <p className="text-sm text-foreground/70">
                            {book.author}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-accent">
                          {book.month}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                        {`rating: ${book.rating}`}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </SectionShell>
    </section>
  )
}
