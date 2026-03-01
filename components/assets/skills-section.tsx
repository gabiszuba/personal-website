import { SectionShell } from "../ui/section-shell"

const stackGroups = [
  {
    title: "backend",
    items: ["Java", "NestJS and Node"],
  },
  {
    title: "frontend",
    items: ["Next.js", "React", "CSS", "Tailwind"],
  },
  {
    title: "mobile",
    items: ["Kotlin"],
  },
  {
    title: "data & messaging",
    items: ["Postgres", "MongoDB", "SQL", "RabbitMQ"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills">
      <SectionShell title="skills">
        <p className="text-xs text-muted-foreground font-mono mb-4">
          {"// current stack"}
        </p>
        <div className="space-y-4">
          {stackGroups.map((group) => (
            <div key={group.title} className="border border-border bg-card/70 p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
                {group.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={`${group.title}-${item}`}
                    className="skill-badge font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionShell>
    </section>
  )
}
