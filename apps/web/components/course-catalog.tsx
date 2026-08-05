"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { api } from "@/lib/axios"
import { ArrowRight, Filter, Search, Sparkles, Clock3, PlayCircle } from "lucide-react"

type Course = {
	id: string
	title: string
	description?: string | null
	thumbnail?: string | null
	createdAt?: string
}

const STORAGE_KEY = "focusbee:viewed-courses"

const courseAccentGradients = [
	"from-sky-500 via-cyan-400 to-teal-300",
	"from-violet-500 via-purple-500 to-fuchsia-400",
	"from-amber-500 via-orange-400 to-rose-400",
	"from-emerald-500 via-lime-400 to-green-300",
]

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

function formatDate(dateString?: string) {
	if (!dateString) return ""
	return new Date(dateString).toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
	})
}

function CourseCard({ course, accentIndex, ctaLabel = "Open course" }: { course: Course; accentIndex: number; ctaLabel?: string }) {
	const accent = courseAccentGradients[accentIndex % courseAccentGradients.length]

	return (
		<Link
			href={`/courses/${course.id}`}
			className="group block overflow-hidden rounded-[28px] border border-secondary/60 bg-surface shadow-[0_18px_50px_rgba(113,184,255,0.10)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(113,184,255,0.18)]"
		>
			<div className="relative h-48 overflow-hidden">
				{course.thumbnail ? (
					// eslint-disable-next-line @next/next/no-img-element
					<img src={course.thumbnail} alt={course.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
				) : (
					<div className={`flex h-full w-full items-end bg-gradient-to-br ${accent} p-5`}>
						<div className="max-w-[70%] text-white/95">
							<p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">FocusBee course</p>
							<p className="mt-2 text-lg font-semibold leading-tight">{course.title}</p>
						</div>
						<div className="ml-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
							<PlayCircle size={24} />
						</div>
					</div>
				)}

				<div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-text shadow-sm backdrop-blur">
					Published
				</div>
			</div>

			<div className="space-y-4 p-5">
				<div>
					<h3 className="line-clamp-1 text-lg font-semibold text-text">{course.title}</h3>
					<p className="mt-2 line-clamp-2 text-sm leading-6 text-textSecondary">
						{course.description ?? "A published course will appear here once it is available in the database."}
					</p>
				</div>

				<div className="flex items-center justify-between gap-3 border-t border-secondary pt-4 text-xs text-textSecondary">
					<div className="flex items-center gap-1.5">
						<Clock3 size={14} className="text-muted" />
						<span>{formatDate(course.createdAt) || "Recently added"}</span>
					</div>
					<span className="inline-flex items-center gap-1 font-semibold text-primary transition group-hover:gap-2">
						{ctaLabel}
						<ArrowRight size={14} />
					</span>
				</div>
			</div>
		</Link>
	)
}

export default function CourseCatalog() {
	const [courses, setCourses] = useState<Course[]>([])
	const [loading, setLoading] = useState(true)
	const [viewedIds, setViewedIds] = useState<string[]>([])

	useEffect(() => {
		let mounted = true

		api
			.get("/courses")
			.then((res) => {
				if (!mounted) return
				setCourses(Array.isArray(res.data) ? res.data : [])
			})
			.catch((err) => {
				console.error("Failed to load courses", err)
				if (mounted) setCourses([])
			})
			.finally(() => {
				if (mounted) setLoading(false)
			})

		setViewedIds(readViewedCourseIds())

		const syncViewedCourses = () => setViewedIds(readViewedCourseIds())
		window.addEventListener("focus", syncViewedCourses)
		window.addEventListener("storage", syncViewedCourses)

		return () => {
			mounted = false
			window.removeEventListener("focus", syncViewedCourses)
			window.removeEventListener("storage", syncViewedCourses)
		}
	}, [])

	const continueCourses = useMemo(
		() => courses.filter((course) => viewedIds.includes(course.id)).slice(0, 4),
		[courses, viewedIds]
	)

	const recentCourses = useMemo(
		() => courses.filter((course) => viewedIds.includes(course.id)).slice(0, 3),
		[courses, viewedIds]
	)

	const suggestedCourses = useMemo(
		() => courses.filter((course) => !viewedIds.includes(course.id)),
		[courses, viewedIds]
	)

	if (loading) {
		return <div className="px-8 py-10 text-sm text-textSecondary">Loading courses…</div>
	}

	return (
		<div className="space-y-8 px-4 pb-10 pt-2 sm:px-6 lg:px-8">
			<section className="relative overflow-hidden rounded-[36px] bg-linear-to-br from-background via-white to-[#f2f8ff] p-8 shadow-[0_24px_70px_rgba(113,184,255,0.10)] sm:p-10">
				<div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
				<div className="absolute -bottom-16 right-36 h-28 w-28 rounded-full bg-primary/15 blur-3xl" />

				<div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
					<div className="max-w-xl">
						<div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary backdrop-blur">
							<Sparkles size={14} />
							Courses
						</div>
							<h1 className="mt-5 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
							Find the next course to keep your momentum moving.
						</h1>
							<p className="mt-5 max-w-2xl text-base leading-7 text-textSecondary sm:text-lg">
							Your course dashboard stays empty until published courses exist. When you open a course, it moves into Continue Learning automatically.
						</p>
						<div className="mt-7 flex flex-wrap gap-3">
								<Link href="/dashboard" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primaryHover">
								Back to dashboard
							</Link>
								<button className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-5 py-3 text-sm font-semibold text-textSecondary transition hover:border-primary hover:text-primary">
								Browse published courses
								<ArrowRight size={16} />
							</button>
						</div>
					</div>

					<div className="relative flex items-center justify-center">
						<div className="absolute inset-8 rounded-[32px] bg-white/70 blur-2xl" />
						<div className="relative w-full max-w-md overflow-hidden rounded-[34px] border border-secondary/70 bg-white/85 p-4 shadow-[0_24px_70px_rgba(113,184,255,0.12)] backdrop-blur">
							<div className="overflow-hidden rounded-[28px] bg-linear-to-br from-background via-white to-[#eef7ff]">
								<img src="/topbrain.png" alt="FocusBee course artwork" className="h-[340px] w-full object-cover object-center" />
							</div>
							<div className="mt-4 grid grid-cols-2 gap-3 text-sm">
								<div className="rounded-2xl bg-primary px-4 py-3 text-white">
									<p className="text-xs text-white/60">Continue</p>
									<p className="mt-1 font-semibold">Pinned by your activity</p>
								</div>
								<div className="rounded-2xl bg-background px-4 py-3 text-text">
									<p className="text-xs text-textSecondary">Suggested</p>
									<p className="mt-1 font-semibold">Updated as courses publish</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="flex flex-wrap items-center justify-between gap-4 rounded-[26px] border border-secondary bg-white px-5 py-4 shadow-sm">
				<div className="flex flex-wrap gap-2">
					{["All", "Continue", "Recently viewed", "Suggested"].map((label, index) => (
						<button
							key={label}
							className={`rounded-full px-4 py-2 text-sm font-medium transition ${
								index === 0 ? "bg-primary text-white" : "bg-background text-textSecondary hover:bg-secondary"
							}`}
						>
							{label}
						</button>
					))}
				</div>

				<div className="flex items-center gap-2">
					<button className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-4 py-2 text-sm font-medium text-textSecondary transition hover:border-primary hover:text-primary">
						<Search size={16} />
						Search
					</button>
					<button className="inline-flex items-center gap-2 rounded-full border border-secondary bg-white px-4 py-2 text-sm font-medium text-textSecondary transition hover:border-primary hover:text-primary">
						<Filter size={16} />
						Filter
					</button>
				</div>
			</section>

			{continueCourses.length > 0 && (
				<section className="space-y-5">
					<div className="flex items-center justify-between gap-4">
						<div>
							<h2 className="text-2xl font-semibold text-text">Continue Learning</h2>
							<p className="mt-1 text-sm text-textSecondary">Courses you have opened recently are promoted here.</p>
						</div>
						<Link href="/dashboard/courses" className="text-sm font-semibold text-primary hover:text-primaryHover">
							View all
						</Link>
					</div>

					<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
						{continueCourses.map((course, index) => (
							<div key={course.id} className="rounded-[28px] bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
								<CourseCard course={course} accentIndex={index} ctaLabel="Continue" />
							</div>
						))}
					</div>
				</section>
			)}

			<section className="space-y-5">
				<div className="flex items-center justify-between gap-4">
						<div>
							<h2 className="text-2xl font-semibold text-text">Recently Viewed</h2>
							<p className="mt-1 text-sm text-textSecondary">The last courses you opened appear here.</p>
					</div>
						<Link href="/dashboard/courses" className="text-sm font-semibold text-primary hover:text-primaryHover">
						View all
					</Link>
				</div>

				{recentCourses.length > 0 ? (
					<div className="grid gap-5 md:grid-cols-3">
						{recentCourses.map((course, index) => (
							<CourseCard key={course.id} course={course} accentIndex={index + 1} ctaLabel="Open" />
						))}
					</div>
				) : (
					<div className="rounded-[28px] border border-dashed border-secondary bg-white px-6 py-10 text-center text-sm text-textSecondary shadow-sm">
						No recently viewed courses yet.
					</div>
				)}
			</section>

			<section className="space-y-5">
				<div className="flex items-center justify-between gap-4">
						<div>
							<h2 className="text-2xl font-semibold text-text">Suggested for You</h2>
							<p className="mt-1 text-sm text-textSecondary">Published courses you have not opened yet.</p>
					</div>
						<Link href="/dashboard/courses" className="text-sm font-semibold text-primary hover:text-primaryHover">
						View all
					</Link>
				</div>

				{suggestedCourses.length > 0 ? (
					<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
						{suggestedCourses.map((course, index) => (
							<CourseCard key={course.id} course={course} accentIndex={index + 2} />
						))}
					</div>
				) : courses.length > 0 ? (
					<div className="rounded-[28px] border border-dashed border-secondary bg-white px-6 py-10 text-center text-sm text-textSecondary shadow-sm">
						All available courses are already in your recent history.
					</div>
				) : (
					<div className="rounded-[28px] border border-dashed border-secondary bg-white px-6 py-10 text-center text-sm text-textSecondary shadow-sm">
						No published courses yet. Once the database has published courses, they will appear here.
					</div>
				)}
			</section>
		</div>
	)
}