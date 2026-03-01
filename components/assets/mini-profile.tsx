import Image from "next/image"

export function MiniProfile() {
  const emailAddress = process.env.OWNER_MAIL

  return (
    <div className="border-2 border-border bg-card/80 p-3 space-y-3">
      <Image className="mx-auto" width={80} height={80} src={"/images/rubber_ducky.png"} alt={"icon"}>
      </Image>
      <div className="text-center">
        <p className="text-sm font-bold font-mono text-foreground">gabszuba</p>
        <p className="text-xs text-muted-foreground font-mono">developer</p>
        <p className="text-xs text-muted-foreground font-mono">est. 2003</p>
      </div>
      <div className="mt-4 text-[11px] text-muted-foreground font-mono">
        <p>
          <span className="text-accent"> interests: </span>{" coding, history, film photography, art, games, music, books, politics, sports, open source and more"}</p>
        <p className="mt-1"><span className="text-accent"> location: </span>brasil // somewhere on the internet</p>
      </div>
      <div className="pt-3 mt-1 border-t border-border text-center">
        <a
          href={`mailto:${emailAddress}`}
          className="inline-flex flex-col items-center gap-2 text-xs font-mono text-accent break-all hover:underline"
        >
          <Image
            src="/images/email_me.gif"
            alt="Email me"
            width={120}
            height={31}
            unoptimized
            className="h-auto"
          />
        </a>
      </div>
    </div>
  )
}
