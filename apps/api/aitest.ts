import 'dotenv/config'
import { fetchYoutubeTranscript } from "./services/youtube"
import { chunkTranscript } from "./services/chunker"
import { analyzeChunk, analyzeCourse } from "./services/ai"

async function test() {
  const { transcript, fullText } = await fetchYoutubeTranscript(
    "https://www.youtube.com/watch?v=F2FmTdLtb_4"
  )

  const chunks = chunkTranscript(transcript)

  console.log("Analyzing first chunk...")
  const chunkResult = await analyzeChunk(chunks[0].content, 0, chunks.length)
  console.log("\nFlashcards:", chunkResult.flashcards)
  console.log("\nSummary:", chunkResult.summary)
  console.log("\nSimplification:", chunkResult.simplification)
  console.log("\nReal world:", chunkResult.realWorld)
  console.log("\nKey points:", chunkResult.keyPoints)

  console.log("\n\nAnalyzing full course...")
  const courseResult = await analyzeCourse(fullText, "Test Course")
  console.log("\nOverall summary:", courseResult.overallSummary)
  console.log("\nMCQ questions:", courseResult.mcqQuestions.length)
  console.log("\nFirst MCQ:", courseResult.mcqQuestions[0])
}

test().catch(console.error)