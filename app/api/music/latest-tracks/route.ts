import { NextResponse } from "next/server"

interface LastFmTrack {
  name?: string
  artist?: {
    ["#text"]?: string
    name?: string
  }
}

interface LastFmResponse {
  recenttracks?: {
    track?: LastFmTrack[]
  }
}

interface YouTubeSearchItem {
  id?: {
    videoId?: string
  }
}

function getEnv(name: string) {
  return process.env[name]?.trim()
}

function getYouTubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`
}

export async function GET() {
  const lastFmApiKey = getEnv("LASTFM_API_KEY")
  const lastFmUsername = getEnv("LASTFM_USERNAME")
  const youtubeApiKey = getEnv("YOUTUBE_API_KEY")
  const limit = 15

  if (!lastFmApiKey || !lastFmUsername) {
    return NextResponse.json(
      {
        error: "missing LASTFM_API_KEY or LASTFM_USERNAME",
        items: [],
      },
      { status: 500 }
    )
  }

  try {
    const lastFmUrl =
      "https://ws.audioscrobbler.com/2.0/" +
      `?method=user.getrecenttracks&user=${encodeURIComponent(lastFmUsername)}` +
      `&api_key=${encodeURIComponent(lastFmApiKey)}` +
      `&limit=${limit}&format=json`

    const lastFmResponse = await fetch(lastFmUrl, {
      next: { revalidate: 1800 },
    })

    if (!lastFmResponse.ok) {
      return NextResponse.json(
        {
          error: "last.fm request failed",
          items: [],
        },
        { status: 502 }
      )
    }

    const lastFmData = (await lastFmResponse.json()) as LastFmResponse
    const recentTracks = (lastFmData.recenttracks?.track ?? [])
      .map((track, index) => ({
        id: `${index}-${track.name ?? "unknown-track"}`,
        name: track.name ?? "unknown track",
        artist: track.artist?.["#text"] ?? track.artist?.name ?? "unknown artist",
      }))
      .filter((track) => track.name && track.artist)

    if (!youtubeApiKey) {
      const items = recentTracks.map((track) => ({
        ...track,
        fullTrackUrl: null,
      }))

      return NextResponse.json({
        items,
        warning: "missing YOUTUBE_API_KEY, YouTube embeds unavailable",
      })
    }

    const items = await Promise.all(
      recentTracks.map(async (track) => {
        try {
          const searchTerms = [
            `${track.name} ${track.artist} official audio`,
            `${track.name} ${track.artist} audio`,
            `${track.artist} ${track.name}`,
          ]

          for (const searchTerm of searchTerms) {
            const youTubeUrl =
              "https://www.googleapis.com/youtube/v3/search" +
              `?part=snippet&type=video&videoEmbeddable=true&maxResults=5` +
              `&q=${encodeURIComponent(searchTerm)}` +
              `&key=${encodeURIComponent(youtubeApiKey)}`

            const youTubeResponse = await fetch(youTubeUrl, {
              next: { revalidate: 1800 },
            })

            if (!youTubeResponse.ok) {
              continue
            }

            const youTubeData = (await youTubeResponse.json()) as {
              items?: YouTubeSearchItem[]
            }
            const firstEmbeddableVideo = youTubeData.items?.find(
              (candidate) => candidate.id?.videoId
            )

            if (firstEmbeddableVideo?.id?.videoId) {
              return {
                ...track,
                fullTrackUrl: getYouTubeWatchUrl(firstEmbeddableVideo.id.videoId),
              }
            }
          }

          return {
            ...track,
            fullTrackUrl: null,
          }
        } catch {
          return {
            ...track,
            fullTrackUrl: null,
          }
        }
      })
    )

    const unavailableCount = items.filter((track) => !track.fullTrackUrl).length

    return NextResponse.json({
      items,
      warning:
        unavailableCount > 0
          ? `${unavailableCount} track${unavailableCount === 1 ? "" : "s"} could not be matched on YouTube`
          : undefined,
    })
  } catch {
    return NextResponse.json(
      {
        error: "could not load music data",
        items: [],
      },
      { status: 502 }
    )
  }
}
