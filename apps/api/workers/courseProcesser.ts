import { Worker, Job } from "bullmq"
import { redis } from "../redis"
import {db} from "../prisma/prismaInstance"
import { fetchYoutubeTranscript } from "../services/youtube"
import { chunkTranscript } from "../services/chunker"
import {
  analyzeChunk,
  analyzeCourse,
  delay,
  CHUNK_DELAY_MS,
} from "../services/ai"
import {CourseJobData} from "../queue"

async function processCourse(job: Job) {
  const { courseId, youtubeUrl, courseTitle } = job.data

  console.log(`Processing course: ${courseId}`)

  try {
    // ── 1. mark as processing so admin can see progress ──
    await db.course.update({
      where: { id: courseId },
      data: { status: "PROCESSING" },
    })

    // ── 2. fetch transcript from YouTube ─────────────────
    await job.updateProgress(10)
    console.log("Fetching transcript...")
    const { transcript, fullText } = await fetchYoutubeTranscript(youtubeUrl)

    // ── 3. chunk the transcript ───────────────────────────
    await job.updateProgress(20)
    console.log("Chunking transcript...")
    const chunks = chunkTranscript(transcript)
    console.log(`Created ${chunks.length} chunks`)

    // ── 4. save raw chunks to DB ──────────────────────────
    await db.videoChunk.createMany({
      data: chunks.map((chunk) => ({
        courseId,
        content: chunk.content,
        startTime: chunk.startTime,
        endTime: chunk.endTime,
        orderIndex: chunk.orderIndex,
      })),
    })

    // ── 5. analyze each chunk with AI ────────────────────
    // respects Groq rate limits with delay between calls
    const allFlashcards: { front: string; back: string; orderIndex: number }[] = []

    for (let i = 0; i < chunks.length; i++) {
      console.log(`Analyzing chunk ${i + 1} of ${chunks.length}...`)

      const analysis = await analyzeChunk(
        chunks[i].content,
        i,
        chunks.length
      )

      // collect flashcards from this chunk
      analysis.flashcards.forEach((card, cardIndex) => {
        allFlashcards.push({
          front: card.front,
          back: card.back,
          orderIndex: i * 10 + cardIndex, // preserve chunk order
        })
      })

      // update progress bar — goes from 20% to 80% across chunks
      const progress = 20 + Math.round((i / chunks.length) * 60)
      await job.updateProgress(progress)

      // wait between AI calls to respect rate limits
      if (i < chunks.length - 1) {
        await delay(CHUNK_DELAY_MS)
      }
    }

    // ── 6. save all flashcards to DB ──────────────────────
    await db.flashcard.createMany({
      data: allFlashcards.map((card) => ({
        courseId,
        front: card.front,
        back: card.back,
        orderIndex: card.orderIndex,
      })),
    })

    // ── 7. analyze full course (summary + MCQs) ───────────
    await job.updateProgress(85)
    console.log("Generating course summary and MCQs...")
    await delay(CHUNK_DELAY_MS) // wait before final AI call

    const courseAnalysis = await analyzeCourse(fullText, courseTitle)

    // ── 8. save course summary ────────────────────────────
    await db.courseSummary.create({
      data: {
        courseId,
        summary: courseAnalysis.overallSummary,
        simplification: courseAnalysis.simplification,
        realWorld: courseAnalysis.realWorld,
        keyPoints: courseAnalysis.keyPoints,
      },
    })

    // ── 9. save MCQ questions ─────────────────────────────
    await db.mcqQuestion.createMany({
      data: courseAnalysis.mcqQuestions.map((q, index) => ({
        courseId,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        orderIndex: index,
      })),
    })

    // ── 10. mark as published — users can now see it ──────
    await job.updateProgress(100)
    await db.course.update({
      where: { id: courseId },
      data: { status: "PUBLISHED" },
    })

    console.log(`Course ${courseId} published successfully`)

  } catch (err: any) {
    // if anything fails, mark course as FAILED
    // admin can see it failed and retry
    await db.course.update({
      where: { id: courseId },
      data: { status: "FAILED" },
    })

    console.error(`Course processing failed for ${courseId}:`, err.message)

    // re-throw so BullMQ knows to retry
    throw err
  }
}

// start the worker — this runs continuously listening for jobs
export const courseWorker = new Worker(
  "course-processing",
  processCourse,
  {
    connection: redis,
    concurrency: 1, // process one course at a time
                    // Groq free tier can't handle parallel AI calls
  }
)

courseWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`)
})

courseWorker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err.message)
})