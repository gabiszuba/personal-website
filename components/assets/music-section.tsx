"use client"

import { useEffect, useRef, useState } from "react"

import { SectionShell } from "../ui/section-shell"

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: string | HTMLElement,
        options: {
          videoId: string
          width?: number | string
          height?: number | string
          playerVars?: Record<string, number | string>
          events?: {
            onReady?: () => void
            onStateChange?: () => void
          }
        }
      ) => YouTubePlayer
    }
    onYouTubeIframeAPIReady?: (() => void) | undefined
  }
}

type YouTubePlayer = {
  destroy: () => void
  playVideo: () => void
  pauseVideo: () => void
  stopVideo: () => void
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  getCurrentTime: () => number
  getDuration: () => number
}

type TopTrack = {
  id: string
  name: string
  artist: string
  fullTrackUrl: string | null
}

type ApiResponse = {
  items?: TopTrack[]
  error?: string
  warning?: string
}

function hasFullTrackUrl(
  track: TopTrack
): track is TopTrack & { fullTrackUrl: string } {
  return Boolean(track.fullTrackUrl)
}

function getYouTubeVideoId(trackUrl: string) {
  try {
    const url = new URL(trackUrl)

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1) || null
    }

    if (url.hostname.includes("youtube.com")) {
      return url.searchParams.get("v")
    }
  } catch {
    return null
  }

  return null
}

export function MusicSection() {
  const [tracks, setTracks] = useState<TopTrack[]>([])
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const playerRef = useRef<YouTubePlayer | null>(null)
  const pollTimerRef = useRef<number | null>(null)

  useEffect(() => {
    let isMounted = true

    async function loadTracks() {
      try {
        const response = await fetch("/api/music/latest-tracks")
        const data = (await response.json()) as ApiResponse

        if (!response.ok) {
          throw new Error(data.error ?? "could not load tracks")
        }

        if (!isMounted) {
          return
        }

        setTracks(data.items ?? [])
        setWarning(data.warning ?? null)
      } catch (loadError) {
        if (!isMounted) {
          return
        }

        setError(
          loadError instanceof Error ? loadError.message : "could not load tracks"
        )
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadTracks()

    return () => {
      isMounted = false
    }
  }, [])

  function clearPollTimer() {
    if (pollTimerRef.current !== null) {
      window.clearInterval(pollTimerRef.current)
      pollTimerRef.current = null
    }
  }

  function syncPlaybackInfo() {
    const player = playerRef.current

    if (!player) {
      return
    }

    const nextCurrentTime = player.getCurrentTime()
    const nextDuration = player.getDuration()

    if (Number.isFinite(nextCurrentTime)) {
      setCurrentTime(nextCurrentTime)
    }

    if (Number.isFinite(nextDuration)) {
      setDuration(nextDuration)
    }

    setIsMuted(player.isMuted())
  }

  function startPolling() {
    clearPollTimer()
    syncPlaybackInfo()
    pollTimerRef.current = window.setInterval(syncPlaybackInfo, 500)
  }

  function formatTime(totalSeconds: number) {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds))
    const minutes = Math.floor(safeSeconds / 60)
    const seconds = safeSeconds % 60

    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  function playVideo() {
    playerRef.current?.playVideo()
    startPolling()
  }

  function pauseVideo() {
    playerRef.current?.pauseVideo()
    syncPlaybackInfo()
  }

  function stopVideo() {
    playerRef.current?.stopVideo()
    clearPollTimer()
    setCurrentTime(0)
  }

  function seekBy(offsetSeconds: number) {
    const player = playerRef.current

    if (!player) {
      return
    }

    const nextTime = Math.min(
      Math.max(player.getCurrentTime() + offsetSeconds, 0),
      Math.max(player.getDuration(), 0)
    )

    player.seekTo(nextTime, true)
    setCurrentTime(nextTime)
  }

  function toggleMute() {
    const player = playerRef.current

    if (!player) {
      return
    }

    if (player.isMuted()) {
      player.unMute()
      setIsMuted(false)
      return
    }

    player.mute()
    setIsMuted(true)
  }

  const embeddableTracks = tracks.filter(hasFullTrackUrl)
  const activeTrack = embeddableTracks[activeTrackIndex]
  const activeVideoId = activeTrack
    ? getYouTubeVideoId(activeTrack.fullTrackUrl)
    : null

  useEffect(() => {
    if (!embeddableTracks.length) {
      if (activeTrackIndex !== 0) {
        setActiveTrackIndex(0)
      }
      return
    }

    if (activeTrackIndex > embeddableTracks.length - 1) {
      setActiveTrackIndex(0)
    }
  }, [activeTrackIndex, embeddableTracks.length])

  function playNextTrack() {
    if (embeddableTracks.length < 2) {
      return
    }

    setActiveTrackIndex((currentIndex) =>
      currentIndex >= embeddableTracks.length - 1 ? 0 : currentIndex + 1
    )
  }

  function playPreviousTrack() {
    if (embeddableTracks.length < 2) {
      return
    }

    setActiveTrackIndex((currentIndex) =>
      currentIndex <= 0 ? embeddableTracks.length - 1 : currentIndex - 1
    )
  }

  function handleTrackChange(trackId: string) {
    const nextIndex = embeddableTracks.findIndex((track) => track.id === trackId)

    if (nextIndex >= 0) {
      setActiveTrackIndex(nextIndex)
    }
  }

  useEffect(() => {
    if (!activeVideoId) {
      return
    }

    let cancelled = false

    function mountPlayer() {
      if (!window.YT || cancelled) {
        return
      }

      playerRef.current?.destroy()
      clearPollTimer()

      playerRef.current = new window.YT.Player("music-player-embed", {
        videoId: activeVideoId!,
        width: 0,
        height: 0,
        playerVars: {
          autoplay: 0,
          controls: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            if (cancelled) {
              return
            }

            syncPlaybackInfo()
          },
          onStateChange: () => {
            syncPlaybackInfo()
          },
        },
      })
    }

    if (window.YT?.Player) {
      mountPlayer()
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      )

      window.onYouTubeIframeAPIReady = () => {
        mountPlayer()
      }

      if (!existingScript) {
        const script = document.createElement("script")
        script.src = "https://www.youtube.com/iframe_api"
        document.body.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      clearPollTimer()
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [activeVideoId])

  useEffect(() => {
    return () => {
      clearPollTimer()
    }
  }, [])

  return (
    <section id="music">
      <SectionShell title="music">
        <div className="space-y-4">
          <p className="text-xs font-mono text-muted-foreground">
            {"// what i've been listening to"}
          </p>

          {isLoading ? (
            <div className="border border-border bg-card/70 p-4">
              <p className="text-sm font-mono text-primary">{"loading tracks..."}</p>
            </div>
          ) : null}

          {error ? (
            <div className="border border-border bg-card/70 p-4">
              <p className="text-sm font-mono text-accent">{error}</p>
            </div>
          ) : null}

          {warning ? (
            <div className="border border-border bg-card/70 p-4">
              <p className="text-sm font-mono text-accent">{warning}</p>
            </div>
          ) : null}

          {!isLoading && !error && activeTrack && activeVideoId && (
            <div className="window mx-auto max-w-md">
              <div className="title-bar">
                <div className="title-bar-text">{"CD Player"}</div>
                <div className="title-bar-controls">
                  <button aria-label="Minimize"></button>
                  <button aria-label="Maximize"></button>
                  <button aria-label="Close"></button>
                </div>
              </div>

              <div className="window-body text-background">
                <div className="mb-2 space-x-2 leading-none">
                  <span>{"Disc"}</span>
                  <span>{"View"}</span>
                  <span>{"Options"}</span>
                  <span>{"Help"}</span>
                </div>

                <div className="grid grid-cols-2 mb-2 gap-2">
                  <div
                    id="music-player-embed"
                    className="w-full h-16" />

                  <div className="cd-player-controls grid grid-cols-5 gap-1">
                    <button
                      aria-label="Play"
                      className="cd-player-icon-button play col-span-3"
                      onClick={playVideo}
                      type="button"
                    ></button>
                    <button
                      aria-label="Pause"
                      className="cd-player-icon-button pause"
                      onClick={pauseVideo}
                      type="button"
                    ></button>
                    <button
                      aria-label="Stop"
                      className="cd-player-icon-button stop"
                      onClick={stopVideo}
                      type="button"
                    ></button>
                    <button
                      aria-label="Previous track"
                      className="cd-player-icon-button previous-track"
                      onClick={playPreviousTrack}
                      type="button"
                    ></button>
                    <button
                      aria-label="Rewind 15 seconds"
                      className="cd-player-icon-button rewind"
                      onClick={() => seekBy(-15)}
                      type="button"
                    ></button>
                    <button
                      aria-label="Forward 15 seconds"
                      className="cd-player-icon-button forward"
                      onClick={() => seekBy(15)}
                      type="button"
                    ></button>
                    <button
                      aria-label="Next track"
                      className="cd-player-icon-button next-track"
                      onClick={playNextTrack}
                      type="button"
                    ></button>
                    <button
                      aria-label={isMuted ? "Unmute" : "Mute"}
                      className={`cd-player-icon-button ${isMuted ? "unmute" : "mute"}`}
                      onClick={toggleMute}
                      type="button"
                    ></button>

                  </div>

                </div>

                <div className="text-black space-y-2 mb-2 grid grid-cols-[auto_1fr]">
                  <label htmlFor="artist-display">{"Artist: "}</label>
                  <select
                    id="artist-display"
                    className="w-full"
                    value={activeTrack.artist}
                    onChange={() => undefined}
                  >
                    <option>{activeTrack.artist}</option>
                  </select>

                  <label htmlFor="artist-display">{"Playlist: "}</label>
                  <div className="field-border-disabled w-full p-1!">recent_collection (1) </div>

                  <label htmlFor="title-display">{"Track: "}</label>
                  <select
                    id="title-display"
                    className="w-full"
                    value={activeTrack.id}
                    onChange={(event) => handleTrackChange(event.target.value)}
                  >
                    {embeddableTracks.map((track) => (
                      <option key={track.id} value={track.id}>
                        {`${track.artist} - ${track.name}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="status-bar text-black">
                <p className="status-bar-field">
                  {`Total Play ${formatTime(duration)}`}
                </p>
                <p className="status-bar-field">
                  {`Track ${formatTime(currentTime)}`}
                </p>
              </div>
            </div>
          )}

          {!isLoading && !error && !activeTrack && (
            <div className="border border-border bg-card/70 p-4">
              <p className="text-sm font-mono text-muted-foreground">
                {"no playable YouTube track found right now"}
              </p>
            </div>
          )}
        </div>
      </SectionShell>
    </section >
  )
}
