import Groq from "groq-sdk"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! })
console.log("KEY:", process.env.GROQ_API_KEY)
console.log("LENGTH:", process.env.GROQ_API_KEY?.length)



// ─── Output types ─────────────────────────────────────────

export interface ChunkAnalysis {
  flashcards: {
    front: string  // question
    back: string   // answer
  }[]
  summary: string         // 2-3 sentence summary of this chunk
  simplification: string  // explain like the user is 16, plain english
  realWorld: string       // one real world example of this concept
  keyPoints: string[]     // 3-5 bullet points
}

export interface CourseAnalysis {
  overallSummary: string    // summary of the whole course
  simplification: string    // whole course explained simply
  realWorld: string         // real world applications of the course
  keyPoints: string[]       // top 5-8 takeaways from the whole course
  mcqQuestions: {
    question: string
    options: string[]       // always 4 options
    correctIndex: number    // 0-3
  }[]
}

// ─── Per-chunk analysis ───────────────────────────────────

export async function analyzeChunk(
  chunkText: string,
  chunkIndex: number,
  totalChunks: number
): Promise<ChunkAnalysis> {

  const prompt = `
You are an educational AI assistant helping students with ADHD learn effectively.
Analyze this video transcript section (part ${chunkIndex + 1} of ${totalChunks}).

TRANSCRIPT:
"""
${chunkText}
"""

Return ONLY a valid JSON object with NO markdown, NO backticks, NO extra text.
Exactly this structure:
{
  "flashcards": [
    { "front": "question here", "back": "answer here" },
    { "front": "question here", "back": "answer here" },
    { "front": "question here", "back": "answer here" }
  ],
  "summary": "2-3 sentence summary of what was covered in this section",
  "simplification": "explain the key idea in plain English like talking to a 16 year old, no jargon",
  "realWorld": "one concrete real world example or application of the main concept here",
  "keyPoints": [
    "key point 1",
    "key point 2",
    "key point 3"
  ]
}
  Rules:
- flashcards: minimum 3, maximum 5 — only the most important concepts
- keep flashcard answers short (1-2 sentences max)
- simplification must be genuinely simple — no technical terms without explanation
- realWorld must be a specific example, not generic
- keyPoints: 3-5 bullet points, each under 15 words
`

const result = await groq.chat.completions.create({
  model: "llama-3.3-70b-versatile",  // free, very capable
  messages: [{ role: "user", content: prompt }],
  temperature: 0.3,
})
const text = result.choices[0].message.content ?? ""
  // strip markdown code fences if Gemini adds them anyway
  const clean = text
    .replace(/^```json\n?/, "")
    .replace(/^```\n?/, "")
    .replace(/\n?```$/, "")
    .trim()

  try {
    return JSON.parse(clean) as ChunkAnalysis
  } catch {
    throw new Error(
      `Gemini returned invalid JSON for chunk ${chunkIndex}: ${clean.slice(0, 200)}`
    )
  }
}

// ─── Whole-course analysis ────────────────────────────────
// runs once after all chunks are processed
// sends the full transcript to get overall summary + MCQ questions

export async function analyzeCourse(
  fullText: string,
  courseTitle: string
): Promise<CourseAnalysis> {

  // truncate if too long — Gemini 1.5 Flash has 1M token limit
  // but we keep it reasonable to stay fast and free
  const truncated = fullText.slice(0, 12000)

  const prompt = `
You are an educational AI assistant helping students with ADHD learn effectively.
Analyze this full video course transcript for a course titled: "${courseTitle}".

TRANSCRIPT:
"""
${truncated}
"""

Return ONLY a valid JSON object with NO markdown, NO backticks, NO extra text.
Exactly this structure:
{
  "overallSummary": "3-4 sentence summary of the entire course",
  "simplification": "explain the entire course simply in 2-3 sentences, like talking to someone with no background",
  "realWorld": "explain 2-3 real world scenarios where someone would use what they learned in this course",
  "keyPoints": [
    "top takeaway 1",
    "top takeaway 2",
    "top takeaway 3",
    "top takeaway 4",
    "top takeaway 5"
  ],
  "mcqQuestions": [
    {
      "question": "question text here",
      "options": ["option A", "option B", "option C", "option D"],
      "correctIndex": 0
    }
  ]
}
  Rules:
- mcqQuestions: exactly 10 questions covering the most important concepts
- each question must have exactly 4 options
- correctIndex is 0-3 (index of the correct option in the options array)
- make questions genuinely test understanding, not just memorization
- keyPoints: exactly 5, each under 20 words
`
const result = await groq.chat.completions.create({
  model: "llama-3.3-70b-versatile",  // free, very capable
  messages: [{ role: "user", content: prompt }],
  temperature: 0.3,
})
  const text = result.choices[0].message.content ?? ""

  const clean = text
    .replace(/^```json\n?/, "")
    .replace(/^```\n?/, "")
    .replace(/\n?```$/, "")
    .trim()

  try {
    return JSON.parse(clean) as CourseAnalysis
  } catch {
    throw new Error(
      `Gemini returned invalid JSON for course analysis: ${clean.slice(0, 200)}`
    )
  }
}

// ─── Rate limit helper ────────────────────────────────────
// Gemini free tier: 15 requests per minute
// add a delay between chunk calls so you don't hit the limit

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// call this between each chunk analysis
// 4 seconds between calls = max 15 calls/min safely
export const CHUNK_DELAY_MS = 4000