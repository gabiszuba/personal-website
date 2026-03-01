import Image from "next/image"

const asideGifs = [
  { src: "/images/hello_world.gif", alt: "Hello world gif" },
  { src: "/images/cats_people.gif", alt: "Cats and people gif" },
  { src: "/images/coffee_hurts.gif", alt: "Coffee hurts gif" },
  { src: "/images/computer_own_mind.gif", alt: "Computer own mind gif" },
  { src: "/images/darn_computer.gif", alt: "Darn computer gif" },
]

export default function () {
  return (
    <div className="space-y-3">
      {asideGifs.map((gif) => (
        <Image
          src={gif.src}
          alt={gif.alt}
          key={gif.alt}
          width={120}
          height={31}
          unoptimized
          className="h-auto mx-auto"
        />
      ))}
    </div>
  )
}
