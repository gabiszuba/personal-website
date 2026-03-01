const updates = [
  { date: "22/02", text: "initial commit" },
]

export function NotesBox() {
  return (
    <div className="border-2 border-border bg-card/80 p-3 max-h-48 overflow-y-auto">
      <div className="space-y-2">
        {updates.map((update, i) => (
          <div key={i} className="flex gap-2 text-[11px] font-mono">
            <span className="text-accent shrink-0">{update.date}</span>
            <span className="text-foreground/70">{update.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
