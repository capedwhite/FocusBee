import { YoutubeTranscript } from "youtube-transcript"

// what each transcript line looks like
export interface TranscriptLine {
  text: string
  offset: number   // milliseconds from start
  duration: number // milliseconds this line lasts
}

// the full result we return from this service
export interface YoutubeData {
  videoId: string
  transcript: TranscriptLine[]
  fullText: string  // all transcript lines joined — used for chunking
}

// pulls the video id out of any youtube url format:
// https://www.youtube.com/watch?v=abc123
// https://youtu.be/abc123
// https://www.youtube.com/embed/abc123
export function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([^&\n?#]+)/,
    /(?:youtu\.be\/)([^&\n?#]+)/,
    /(?:youtube\.com\/embed\/)([^&\n?#]+)/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }

  return null
}

export async function fetchYoutubeTranscript(
  youtubeUrl: string
): Promise {
  // step 1 — extract video id from url
  const videoId = extractVideoId(youtubeUrl)
  if (!videoId) {
    throw new Error(`Could not extract video ID from URL: ${youtubeUrl}`)
  }

  // step 2 — fetch transcript from YouTube
  // this uses YouTube's own subtitle system — no API key needed
  let raw: TranscriptLine[]
  try {
    raw = await YoutubeTranscript.fetchTranscript(videoId)
  } catch (err: any) {
    // YouTube returns an error if the video has no captions
    if (err.message?.includes("disabled")) {
      throw new Error(
        "This video has captions disabled. Only videos with captions can be processed."
      )
    }
    throw new Error(`Failed to fetch transcript: ${err.message}`)
  }

  if (!raw || raw.length === 0) {
    throw new Error("Transcript is empty — video may not have captions.")
  }

  // step 3 — join all lines into one string for chunking later
  const fullText = raw
    .map((line) => line.text)
    .join(" ")
    .replace(/\s+/g, " ")  // collapse multiple spaces
    .trim()

  return { videoId, transcript: raw, fullText }
}