import { NextResponse } from "next/server"

type OpenLibraryDoc = {
  key?: string
  title?: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
  isbn?: string[]
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")?.trim()
  const limit = Number(searchParams.get("limit") ?? "6")

  if (!query) {
    return NextResponse.json(
      { error: "missing search query", items: [] },
      { status: 400 }
    )
  }

  const safeLimit = Number.isFinite(limit)
    ? Math.min(Math.max(Math.trunc(limit), 1), 12)
    : 6

  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${safeLimit}`,
      {
        next: { revalidate: 86400 },
      }
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: "upstream request failed", items: [] },
        { status: 502 }
      )
    }

    const data = (await response.json()) as { docs?: OpenLibraryDoc[] }

    const items = (data.docs ?? []).map((doc, index) => {
      const coverId = doc.cover_i
      const isbn = doc.isbn?.[0]
      const coverUrl = coverId
        ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
        : isbn
          ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`
          : null

      return {
        key: doc.key ?? `${query}-${index}`,
        title: doc.title ?? "unknown title",
        author: doc.author_name?.[0] ?? "unknown author",
        year: doc.first_publish_year ?? null,
        coverUrl,
      }
    })

    return NextResponse.json({ items })
  } catch {
    return NextResponse.json(
      { error: "could not reach book service", items: [] },
      { status: 502 }
    )
  }
}
