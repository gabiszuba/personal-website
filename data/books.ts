export type LoggedBook = {
  title: string
  author: string
  month: string
  rating: string
  query: string
}

export type CurrentBook = {
  title: string
  author: string
  progress: string
}

const rawBooksRead = [
  {
    title: "duas vidas",
    author: "fabien toulmé",
    month: "jan",
    rating: "4/5",
    query: "Duas Vidas Fabien Toulmé",
  },
  {
    title: "a revolução chinesa",
    author: "wladimir pomar",
    month: "feb",
    rating: "4/5",
    query: "A Revolução Chinesa Wladimir Pomar",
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

export const currentlyReading: CurrentBook = {
  title: "intermezzo",
  author: "sally rooney",
  progress: "currently reading",
}

export const booksRead = parseBooks(rawBooksRead)
