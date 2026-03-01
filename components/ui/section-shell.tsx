export function SectionShell({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border-2 border-border bg-card/90 overflow-hidden">
      <div className="px-4 py-2 bg-muted text-xs flex items-center justify-between border-b border-border">
        <span className="text-primary font-mono text-sm font-bold">
          {`>> ${title}`}
        </span>
      </div>
      <div className="p-4 md:p-6 ">
        {children}
      </div>
    </div>
  )
}
