export type LoggedBook = {
  title: string
  author: string
  month: string
  rating: string
  query: string
}

const rawBooksRead = [
  {
    title: "the left hand of darkness",
    author: "ursula k. le guin",
    month: "january",
    rating: "4.5/5",
    query: "The Left Hand of Darkness Ursula K. Le Guin",
  },
  {
    title: "never let me go",
    author: "kazuo ishiguro",
    month: "february",
    rating: "5/5",
    query: "Never Let Me Go Kazuo Ishiguro",
  },
  {
    title: "circe",
    author: "madeline miller",
    month: "march",
    rating: "4/5",
    query: "Circe Madeline Miller",
  },
  {
    title: "the dispossessed",
    author: "ursula k. le guin",
    month: "april",
    rating: "5/5",
    query: "The Dispossessed Ursula K. Le Guin",
  },
]

function isLoggedBook(value: unknown): value is LoggedBook {
  if (!value || typeof value !== "object") {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.title === "string" &&
    typeof candidate.author === "string" &&
    typeof candidate.month === "string" &&
    typeof candidate.rating === "string" &&
    typeof candidate.query === "string"
  )
}

function parseBooks(value: unknown): LoggedBook[] {
  if (!Array.isArray(value)) {
    throw new Error("books data must be an array")
  }

  const invalidIndex = value.findIndex((item) => !isLoggedBook(item))
  if (invalidIndex !== -1) {
    throw new Error(`invalid book entry at index ${invalidIndex}`)
  }

  return value
}

export const booksRead = parseBooks(rawBooksRead)
