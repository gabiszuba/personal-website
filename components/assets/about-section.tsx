import Link from "next/link";
import { SectionShell } from "../ui/section-shell";

export function AboutSection() {
  return (
    <section id="about">
      <SectionShell title="about me">
        <div className="space-y-3 text-sm">
          <p>
            {"hey there, welcome to my little corner of the internet! my name is gabrielle zuba, i'm a developer who loves building stuff. i started programming five years ago and haven't stopped since."}
          </p>
          <p>
            {"i believe in a web that's personal, without losing the sense of community, creative, and free. this site is my little home on the internet where i share some of my projects and a bit of my personality. it was a bit (maybe more than a bit) inspired by the internet i grew up with, neocities websites and early blogspot blogs."}
          </p>
          <p>
            {"currently, i work as a developer in the payments sector and 2+ years building web products across frontend and fullstack roles."}
          </p>
          <p>
            you can find me on{" "}
            <Link
              href="https://www.linkedin.com/in/gabrielle-zuba/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              LinkedIn
            </Link>{" "}
            and{" "}
            <Link
              href="https://github.com/gabiszuba"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80 font-medium"
            >
              GitHub
            </Link>
            {" "} or  {" "}
            <Link
              href="https://github.com/gabszuba"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-60 text-sm"
            >
              Old GitHub
            </Link>
            {" "} to see my older projects.
          </p>
        </div>
      </SectionShell>
    </section>
  )
}

