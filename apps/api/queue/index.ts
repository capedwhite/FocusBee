import { Queue } from "bullmq"
import { redis } from "../redis/index"

// job payload — what gets passed to the worker
export interface CourseJobData {
  courseId: string
  youtubeUrl: string
  courseTitle: string
}

// one queue for course processing jobs
export const courseQueue = new Queue("course-processing", {
  connection: redis,
  defaultJobOptions: {
    // retry up to 3 times if the job fails
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 5000,  // wait 5s, then 10s, then 20s between retries
    },
    // keep completed jobs for 24 hours (useful for debugging)
    removeOnComplete: { age: 60 * 60 * 24 },
    // keep failed jobs for 7 days so you can inspect what went wrong
    removeOnFail: { age: 60 * 60 * 24 * 7 },
  },
})

// helper — call this from your route to kick off processing
export async function queueCourseProcessing(
  courseId: string,
  youtubeUrl: string,
  courseTitle: string
) {
  const job = await courseQueue.add("process-course", {
    courseId,
    youtubeUrl,
    courseTitle,
  })

  console.log(`Queued course processing job: ${job.id} for course: ${courseId}`)
  return job.id
}