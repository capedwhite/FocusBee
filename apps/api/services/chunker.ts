import { TranscriptLine } from "./youtube"

export interface TranscriptChunk {
  content: string  // the text for this chunk
  startTime: number  // seconds from video start
  endTime: number    // seconds from video start
  orderIndex: number
}

// how many words per chunk — 300 words ≈ 2-3 mins of video
// big enough for AI to have good context
// small enough to not hit token limits
const WORDS_PER_CHUNK = 300

export function chunkTranscript(
  transcript: TranscriptLine[]
): TranscriptChunk[] {
  const chunks: TranscriptChunk[] = []

  let currentWords: string[] = []
  let chunkStartTime = transcript[0]?.offset ?? 0  // ms
  let lastEndTime = 0
  let orderIndex = 0

  for (const line of transcript) {
    const words = line.text.trim().split(/\s+/)
    currentWords.push(...words)

    // track the end time of the last line we've seen
    lastEndTime = line.offset + line.duration

    // once we hit the word limit, save the chunk and reset
    if (currentWords.length >= WORDS_PER_CHUNK) {
      chunks.push({
        content: currentWords.join(" "),
        startTime: chunkStartTime / 1000,   // convert ms → seconds
        endTime: lastEndTime / 1000,
        orderIndex: orderIndex++,
      })

      // reset for next chunk
      currentWords = []
      chunkStartTime = lastEndTime
    }
  }

  // don't forget the last chunk — it won't hit the word limit exactly
  if (currentWords.length > 0) {
    chunks.push({
      content: currentWords.join(" "),
      startTime: chunkStartTime / 1000,
      endTime: lastEndTime / 1000,
      orderIndex: orderIndex,
    })
  }

  return chunks
}