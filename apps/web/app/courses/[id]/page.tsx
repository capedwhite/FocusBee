"use client"

import { useEffect, useMemo, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import SideNavbar from "@/components/sidenavbar"
import { api } from "@/lib/axios"
import { ArrowLeft, CheckCircle2, Clock3, PlayCircle, Sparkles } from "lucide-react"

type Course = {
	id: string
	title: string
	description?: string | null
	thumbnail?: string | null
	youtubeUrl?: string
	createdAt?: string
	status?: string
	chunks?: CourseChunk[]
	flashcards?: CourseFlashcard[]
	mcqQuestions?: CourseMcq[]
	summary?: CourseSummary | null
}

type CourseChunk = {
	id: string
	content: string
	startTime: number
	endTime: number
	orderIndex: number
}

type CourseFlashcard = {
	id: string
	front: string
	back: string
	orderIndex: number
}

type CourseMcq = {
	id: string
	question: string
	options: string[]
	correctIndex: number
	orderIndex: number
}

type CourseSummary = {
	summary?: string
	realWorld?: string
	simplification?: string
	keyPoints?: string[]
}

const STORAGE_KEY = "focusbee:viewed-courses"

function readViewedCourseIds() {
	if (typeof window === "undefined") return [] as string[]

	try {
		const raw = window.localStorage.getItem(STORAGE_KEY)
		const parsed = raw ? JSON.parse(raw) : []
		return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : []
	} catch {
		return [] as string[]
	}
}

function writeViewedCourseId(courseId: string) {
	const current = readViewedCourseIds().filter((id) => id !== courseId)
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify([courseId, ...current].slice(0, 12)))
	window.dispatchEvent(new Event("storage"))
}

function formatTime(seconds: number) {
	if (!Number.isFinite(seconds)) return "00:00"
	const safeSeconds = Math.max(0, Math.floor(seconds))
	const minutes = Math.floor(safeSeconds / 60)
	const remainingSeconds = safeSeconds % 60
	return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
}

function parseYoutubeId(youtubeUrl?: string) {
	if (!youtubeUrl) return null

	const match = youtubeUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
	return match?.[1] ?? null
}

function buildChunkTitle(content: string, index: number) {
	const firstSentence = content.split(/[.?!]/)[0]?.trim() ?? ""
	const words = firstSentence.split(/\s+/).filter(Boolean)
	const shortTitle = words.slice(0, 6).join(" ")

	if (shortTitle) {
		return shortTitle.length > 42 ? `${shortTitle.slice(0, 42).trim()}…` : shortTitle
	}

	return `Chunk ${index + 1}`
}

export default function CourseDetailPage() {
	const params = useParams<{ id: string }>()
	const courseId = params?.id
	const [course, setCourse] = useState<Course | null>(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [activeChunkIndex, setActiveChunkIndex] = useState(0)
	const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
	const [quizSubmitted, setQuizSubmitted] = useState(false)
	const [quizActiveIndex, setQuizActiveIndex] = useState(0)

	useEffect(() => {
		if (!courseId) return

		let mounted = true
		setLoading(true)
		setError(null)

		api
			.get(`/courses/${courseId}`)
			.then((res) => {
				if (!mounted) return
				setCourse(res.data)
				setActiveChunkIndex(0)
				setQuizActiveIndex(0)
				setSelectedAnswers({})
				setQuizSubmitted(false)
				writeViewedCourseId(courseId)
			})
			.catch((err) => {
				console.error("Failed to load course", err)
				if (mounted) setError("We could not load this course right now.")
			})
			.finally(() => {
				if (mounted) setLoading(false)
			})

		return () => {
			mounted = false
		}
	}, [courseId])

	const metadata = useMemo(() => {
		if (!course) return []

		return [
			{ label: "Chunks", value: course.chunks?.length ?? 0 },
			{ label: "Flashcards", value: course.flashcards?.length ?? 0 },
			{ label: "MCQs", value: course.mcqQuestions?.length ?? 0 },
			{ label: "Status", value: course.status ?? "PUBLISHED" },
		]
	}, [course])

	const youtubeId = useMemo(() => parseYoutubeId(course?.youtubeUrl), [course?.youtubeUrl])
	const chunkCards = useMemo(
		() => course?.chunks?.map((chunk, index) => ({
			...chunk,
			title: buildChunkTitle(chunk.content, index),
		})) ?? [],
		[course?.chunks]
	)
	const activeChunk = chunkCards[activeChunkIndex] ?? chunkCards[0]
	const activeChunkVideoSrc = useMemo(() => {
		if (!youtubeId || !activeChunk) return null

		const start = Math.max(0, Math.floor(activeChunk.startTime))
		const end = Math.max(start + 1, Math.floor(activeChunk.endTime))
		return `https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=1&start=${start}&end=${end}&mute=0`
	}, [activeChunk, youtubeId])
	const summaryPoints = course?.summary?.keyPoints ?? []
	const quizQuestions = course?.mcqQuestions ?? []
	const activeQuestion = quizQuestions[quizActiveIndex]
	const quizScore = useMemo(() => {
		if (!quizSubmitted || !quizQuestions.length) return 0

		return quizQuestions.reduce((score, question) => {
			return selectedAnswers[question.id] === question.correctIndex ? score + 1 : score
		}, 0)
	}, [quizQuestions, quizSubmitted, selectedAnswers])

	function handleSubmitQuiz() {
		setQuizSubmitted(true)
	}

	function handleQuizNext() {
		if (quizActiveIndex < quizQuestions.length - 1) {
			setQuizActiveIndex((current) => current + 1)
			return
		}

		handleSubmitQuiz()
	}

	function handleQuizPrevious() {
		setQuizActiveIndex((current) => Math.max(0, current - 1))
	}

	return (
		<div className="flex min-h-screen bg-background">
			<SideNavbar />
			<main className="flex-1 overflow-y-auto">
				<div className="mx-auto max-w-330 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
					<Link href="/dashboard/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-textSecondary hover:text-primary">
						<ArrowLeft size={16} />
						Back to courses
					</Link>

					{loading ? (
						<div className="rounded-[28px] bg-white p-8 text-sm text-textSecondary shadow-sm">Loading course…</div>
					) : error ? (
						<div className="rounded-[28px] bg-white p-8 text-sm text-rose-600 shadow-sm">{error}</div>
					) : course ? (
						<section className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
							<div className="space-y-8">
								<div className="overflow-hidden rounded-[34px] border border-secondary bg-white shadow-[0_24px_70px_rgba(113,184,255,0.10)]">
									<div className="flex items-start justify-between gap-4 border-b border-secondary/70 px-5 py-5 sm:px-6">
										<div className="flex items-start gap-4">
											<div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-sm">
												<PlayCircle size={22} />
											</div>
											<div>
												<h1 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">{course.title}</h1>
												<p className="mt-1 text-sm text-textSecondary sm:text-base">
													{course.description ?? "This published course has no description yet."}
												</p>
											</div>
										</div>
										<div className="flex items-center gap-2 rounded-full bg-background px-3 py-2 text-xs font-semibold text-primary">
											<Sparkles size={14} />
											Published
										</div>
									</div>

									<div className="relative overflow-hidden bg-linear-to-br from-background via-white to-[#eef7ff]">
										{activeChunkVideoSrc ? (
											<iframe
												title={course.title}
												src={activeChunkVideoSrc}
												key={`${activeChunk?.id ?? "chunk"}-${activeChunkIndex}`}
												className="h-105 w-full"
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
												allowFullScreen
											/>
										) : (
											<img src={course.thumbnail ?? "/topbrain.png"} alt={course.title} className="h-105 w-full object-cover object-center" />
										)}
										<div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-text shadow-sm backdrop-blur">
											{chunkCards.length} learning chunks
										</div>
									</div>

									<div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
										<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
											{metadata.map((item) => (
												<div key={item.label} className="rounded-2xl bg-background px-4 py-3">
													<p className="text-xs font-medium text-textSecondary">{item.label}</p>
													<p className="mt-1 text-lg font-semibold text-text">{item.value as string | number}</p>
												</div>
											))}
										</div>
										<div className="flex flex-wrap gap-3">
											<Link href="#summary" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primaryHover">
												<Clock3 size={16} />
												Go to analysis
											</Link>
											<button className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-3 text-sm font-semibold text-textSecondary transition hover:border-primary hover:text-primary">
												<CheckCircle2 size={16} />
												Mark as completed
											</button>
										</div>
									</div>
								</div>

								<div className="rounded-[34px] border border-secondary bg-white shadow-[0_24px_70px_rgba(113,184,255,0.08)]">
									<div className="flex items-center justify-between border-b border-secondary px-5 py-4 sm:px-6">
										<div>
											<h2 className="text-xl font-semibold text-text">Course Content</h2>
											<p className="mt-1 text-sm text-textSecondary">Each chunk maps to a section of the published transcript.</p>
										</div>
										<span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">{course.chunks?.length ?? 0} chunks</span>
									</div>

									<div className="grid gap-0 xl:grid-cols-[397px_1fr]">
										<div className="border-b border-secondary xl:border-b-0 xl:border-r">
											<div className="max-h-130 overflow-y-auto p-4">
												{chunkCards.length ? (
													<div className="space-y-2">
														{chunkCards.map((chunk, index) => {
															const isActive = index === activeChunkIndex
															return (
																<button
																	key={chunk.id}
																	onClick={() => setActiveChunkIndex(index)}
																	className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${isActive ? "border-primary bg-background" : "border-secondary bg-white hover:border-primary/40 hover:bg-background/60"}`}
																>
																	<div className="flex items-center gap-3">
																		<div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${isActive ? "bg-primary text-white" : "bg-secondary text-text"}`}>
																			{index + 1}
																		</div>
																		<div>
																			<p className="text-sm font-semibold text-text">Chunk {index + 1}</p>
																				<p className="mt-1 text-sm font-medium text-primary">{chunk.title}</p>
																			<p className="mt-1 text-xs text-textSecondary">{formatTime(chunk.startTime)} - {formatTime(chunk.endTime)}</p>
																		</div>
																	</div>
																	<span className="text-xs font-semibold text-primary">{isActive ? "Active" : "View"}</span>
																</button>
															)
														})}
													</div>
												) : (
													<div className="rounded-2xl border border-dashed border-secondary px-4 py-10 text-center text-sm text-textSecondary">
														No chunks were generated for this course yet.
													</div>
												)}
											</div>
										</div>

										<div className="p-5 sm:p-6">
											{activeChunk ? (
												<div className="space-y-4">
													<div className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
														{activeChunk.title}
													</div>
													<p className="text-sm leading-7 text-textSecondary">{activeChunk.content}</p>
													<div className="rounded-2xl bg-background px-4 py-3 text-sm text-textSecondary">
														Start: <span className="font-semibold text-text">{formatTime(activeChunk.startTime)}</span> • End: <span className="font-semibold text-text">{formatTime(activeChunk.endTime)}</span>
													</div>
												</div>
											) : (
												<div className="rounded-2xl border border-dashed border-secondary px-4 py-10 text-center text-sm text-textSecondary">
													Select a chunk to preview its transcript.
												</div>
											)}
										</div>
									</div>
								</div>
							</div>

							<div className="space-y-6 xl:sticky xl:top-8 xl:self-start">
								<div id="summary" className="rounded-[34px] border border-secondary bg-white p-6 shadow-[0_24px_70px_rgba(113,184,255,0.08)]">
									<div className="flex items-center justify-between gap-3">
										<div>
											<h2 className="text-xl font-semibold text-text">AI Analysis</h2>
											<p className="mt-1 text-sm text-textSecondary">Summary, simplification, and key takeaways.</p>
										</div>
										<Sparkles size={18} className="text-primary" />
									</div>

									<div className="mt-5 space-y-4">
										<div className="rounded-2xl bg-background px-4 py-4">
											<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Summary</p>
											<p className="mt-2 text-sm leading-7 text-textSecondary">{course.summary?.summary ?? "No summary is available yet for this course."}</p>
										</div>
										<div className="rounded-2xl bg-background px-4 py-4">
											<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Simplified</p>
											<p className="mt-2 text-sm leading-7 text-textSecondary">{course.summary?.simplification ?? "No simplified explanation is available yet."}</p>
										</div>
										<div className="rounded-2xl bg-background px-4 py-4">
											<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Real world</p>
											<p className="mt-2 text-sm leading-7 text-textSecondary">{course.summary?.realWorld ?? "No real-world explanation is available yet."}</p>
										</div>
									</div>

									{summaryPoints.length > 0 && (
										<div className="mt-5 rounded-2xl border border-secondary bg-white p-4">
											<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Key Points</p>
											<ul className="mt-3 space-y-2 text-sm text-textSecondary">
												{summaryPoints.map((point) => (
													<li key={point} className="flex gap-2">
														<span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
														<span>{point}</span>
													</li>
												))}
											</ul>
										</div>
									)}
								</div>

								<div className="rounded-[34px] border border-secondary bg-white p-6 shadow-[0_24px_70px_rgba(113,184,255,0.08)]">
									<div className="flex items-center justify-between gap-3">
										<div>
											<h2 className="text-xl font-semibold text-text">Flashcards</h2>
											<p className="mt-1 text-sm text-textSecondary">Generated from the transcript chunks already saved in the database.</p>
										</div>
										<span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">{course.flashcards?.length ?? 0} cards</span>
									</div>

									<div className="mt-5">
										{course.flashcards?.length ? (
											<div className="overflow-x-auto pb-2">
												<div className="flex min-w-max gap-3 pr-4">
													{course.flashcards.map((card) => (
														<div key={card.id} className="w-70 shrink-0 rounded-2xl border border-secondary bg-background px-4 py-4">
															<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Flashcard</p>
															<p className="mt-2 text-sm font-semibold text-text">{card.front}</p>
															<p className="mt-2 text-sm leading-7 text-textSecondary">{card.back}</p>
														</div>
													))}
												</div>
											</div>
										) : (
											<div className="rounded-2xl border border-dashed border-secondary px-4 py-10 text-center text-sm text-textSecondary">
												No flashcards have been generated yet.
											</div>
										)}
									</div>
								</div>

								<div className="rounded-[34px] border border-secondary bg-white p-6 shadow-[0_24px_70px_rgba(113,184,255,0.08)]">
									<h2 className="text-xl font-semibold text-text">Practice Questions</h2>
									<p className="mt-1 text-sm text-textSecondary">MCQs saved by the processor for this course.</p>
									{quizQuestions.length ? (() => {
										const question = activeQuestion ?? quizQuestions[0]
										const selectedIndex = selectedAnswers[question.id]
										const correctOption = question.options[question.correctIndex]
										const selectedOption = selectedIndex !== undefined ? question.options[selectedIndex] : null
										const isAnsweredCorrectly = selectedIndex === question.correctIndex

										return (
											<>
												{quizSubmitted && (
													<div className="mt-4 rounded-2xl bg-background px-4 py-4">
														<p className="text-sm font-semibold text-text">Quiz score</p>
														<p className="mt-1 text-2xl font-bold text-primary">{quizScore}/{quizQuestions.length}</p>
														<p className="mt-1 text-sm text-textSecondary">
															{quizScore === quizQuestions.length ? "Perfect score." : "Review the correct answers below."}
														</p>
													</div>
												)}

												<div className="mt-5 overflow-hidden rounded-[28px] border border-secondary bg-background">
													<div className="flex items-center justify-between border-b border-secondary px-4 py-3">
														<p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Question {quizActiveIndex + 1} of {quizQuestions.length}</p>
														<span className="text-xs text-textSecondary">{quizSubmitted ? `${quizScore} correct` : "Answer then continue"}</span>
													</div>

													<div className="p-4">
														<p className="text-sm font-semibold text-text">{question.question}</p>
														<div className="mt-4 space-y-2">
															{question.options.map((option, index) => {
																const isSelected = selectedIndex === index
																const isCorrect = index === question.correctIndex

																return (
																	<button
																		key={option}
																		onClick={() => {
																			if (!quizSubmitted) {
																				setSelectedAnswers((current) => ({ ...current, [question.id]: index }))
																			}
																		}}
																		disabled={quizSubmitted}
																		className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
																			quizSubmitted
																				? isCorrect
																					? "border border-primary bg-primary/10 text-text"
																					: isSelected
																						? "border border-danger bg-red-50 text-danger"
																						: "border border-secondary bg-white text-textSecondary"
																				: isSelected
																					? "border border-primary bg-white text-primary"
																					: "border border-secondary bg-white text-textSecondary hover:border-primary hover:text-primary"
																			}`}>
																		{String.fromCharCode(65 + index)}. {option}
																	</button>
																)
															})}
														</div>

														{quizSubmitted && (
															<div className="mt-4 rounded-2xl bg-white px-4 py-4 text-sm text-textSecondary">
																<p className="font-semibold text-text">Answer</p>
																<p className="mt-2">Your answer: <span className="font-semibold text-text">{selectedOption ?? "Not answered"}</span></p>
																<p className="mt-1">Correct answer: <span className="font-semibold text-primary">{correctOption}</span></p>
																<p className={`mt-2 font-semibold ${isAnsweredCorrectly ? "text-success" : "text-danger"}`}>
																	{isAnsweredCorrectly ? "Correct" : "Incorrect"}
																</p>
															</div>
														)}
													</div>

													<div className="flex items-center justify-between border-t border-secondary px-4 py-3">
														<button
															onClick={handleQuizPrevious}
															disabled={quizActiveIndex === 0}
															className="rounded-full border border-secondary bg-white px-4 py-2 text-xs font-semibold text-textSecondary transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
														>
															Previous
														</button>
														{!quizSubmitted ? (
															<button
																onClick={handleQuizNext}
																className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white transition hover:bg-primaryHover"
															>
																{quizActiveIndex === quizQuestions.length - 1 ? "Finish quiz" : "Next"}
															</button>
														) : (
															<button
																onClick={() => setQuizSubmitted(true)}
																className="rounded-full border border-secondary bg-white px-5 py-2 text-xs font-semibold text-textSecondary transition hover:border-primary hover:text-primary"
															>
																Review answer
															</button>
														)}
													</div>
												</div>
											</>
										)
									})() : (
										<div className="mt-5 rounded-2xl border border-dashed border-secondary px-4 py-10 text-center text-sm text-textSecondary">
											No practice questions are available yet.
										</div>
									)}
								</div>
							</div>
						</section>
					) : null}
				</div>
			</main>
		</div>
	)
}