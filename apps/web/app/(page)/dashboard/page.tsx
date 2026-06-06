"use client"

import Link from "next/link"
import SideNavbar from "@/components/sidenavbar"
import {
  Bell,
  User,
  GraduationCap,
  BookOpen,
  Users,
  Sparkles,
  ChevronRight,
  Play,
  ChevronLeft,
  Globe,
  Plus,
} from "lucide-react"

// ── mock data ────────────────────────────────────────────────
const continueLearning = [
  { title: "Physics Fundamentals", chapter: "Chapter 4 • Motion in 2D", progress: 66, tag: "In Progress", color: "bg-purple-500" },
  { title: "Physics Fundamentals", chapter: "Chapter 4 • Motion in 2D", progress: 66, tag: "In Progress", color: "bg-blue-500" },
  { title: "Physics Fundamentals", chapter: "Chapter 4 • Motion in 2D", progress: 66, tag: "In Progress", color: "bg-gray-800" },
]

const todayPlan = [
  { title: "AI Analysis Review", sub: "Check your insights", time: "4:30 PM", color: "bg-green-500" },
  { title: "Study Room Session", sub: "Check your insights", time: "4:30 PM", color: "bg-blue-500" },
  { title: "Physics Fundamentals", sub: "Check your insights", time: "4:30 PM", color: "bg-purple-500" },
]

const weekDays = ["M", "T", "W", "T", "F", "S", "S"]
const barHeights = [40, 55, 70, 90, 60, 30, 20]

const studyRooms = [
  { name: "Global Study Room", sub: "421 learners online", avatars: 4, extra: 241 },
  { name: "Physics Fundamentals", sub: "158 learners online", avatars: 4, extra: 28 },
]

const recentBooks = [
  { title: "Atomic Habits", author: "James Clear", progress: 72 },
  { title: "Atomic Habits", author: "James Clear", progress: 72 },
]

const achievements = [
  { label: "7 Day Streak", bg: "from-orange-400 to-red-500" },
  { label: "7 Day Streak", bg: "from-yellow-400 to-orange-400" },
  { label: "7 Day Streak", bg: "from-purple-500 to-blue-500" },
  { label: "7 Day Streak", bg: "from-gray-700 to-gray-900" },
]

const calendarDates = [
  { day: "MON", date: 4 },
  { day: "TUE", date: 5 },
  { day: "WED", date: 6, active: true },
  { day: "THU", date: 7 },
  { day: "FRI", date: 8 },
]

const calendarEvents = [
  { title: "UI Fundamental", time: "10:00 - 12:00 PM", top: "top-0" },
  { title: "Calculus", time: "12:00 - 1:00 PM", top: "top-20" },
]

// ── helpers ──────────────────────────────────────────────────
function AvatarStack({ count, extra }: { count: number; extra: number }) {
  const colors = ["bg-pink-400", "bg-blue-400", "bg-green-400", "bg-yellow-400"]
  return (
    <div className="flex items-center gap-1">
      <div className="flex -space-x-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={`w-6 h-6 rounded-full border-2 border-white ${colors[i]}`} />
        ))}
      </div>
      <span className="text-xs text-gray-500">+{extra}</span>
    </div>
  )
}

// ── page ─────────────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <SideNavbar />

      <main className="flex-1 px-8 py-6 overflow-y-auto">

        {/* ── top bar ── */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Welcome back, Learner!</h1>
            <p className="text-sm text-gray-500">Let's make today a productive step forward.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-gray-200 transition">
              <Bell size={20} className="text-gray-600" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200 transition">
              <User size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* ── hero banner ── */}
          <div className="relative rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden mb-6 px-10 py-8 flex items-center justify-between">
          {/* decorative dots */}
            <div className="absolute top-4 left-6 w-3 h-3 bg-primary rounded-full opacity-60" />
          <div className="absolute top-10 right-48 w-5 h-5 bg-indigo-300 rounded-full opacity-50" />
            <div className="absolute bottom-6 right-64 w-3 h-3 bg-primary rounded-full opacity-40" />
            <Sparkles className="absolute top-5 right-96 text-primary opacity-50" size={18} />

          <div className="z-10">
            <h2 className="text-2xl font-bold text-gray-900 leading-tight">
              Distractions don't win.<br />
              <span className="text-primary">You do.</span>
            </h2>
            <Link href="/dashboard/study-session">
              <button className="mt-5 flex items-center gap-2 bg-primary hover:bg-primaryHover transition text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow">
                <Play size={14} fill="white" /> Start a Study Session
              </button>
            </Link>
          </div>

          {/* brain illustration placeholder */}

            <img src="/dashboardBrain.png" alt="Brain Illustration" width={400} height={400} className="object-contain mix-blend-multiply bg-blend-multiply absolute right-30"  />

        </div>

        {/* ── quick access ── */}
        <p className="text-sm font-semibold text-gray-700 mb-3">Quick Access</p>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { icon: <GraduationCap size={22} className="text-primary" />, bg: "bg-blue-50", label: "Courses", sub: "Explore and continue your learning.", href: "/dashboard/courses" },
            { icon: <BookOpen size={22} className="text-green-500" />, bg: "bg-green-50", label: "Books", sub: "Read. Learn. Grow your mind.", href: "/dashboard/books" },
            { icon: <Users size={22} className="text-purple-500" />, bg: "bg-purple-50", label: "Study Room", sub: "Study together in focused environments.", href: "/dashboard/study-room" },
            { icon: <Sparkles size={22} className="text-orange-400" />, bg: "bg-orange-50", label: "AI Analysis", sub: "Get insights and improve your learning", href: "/dashboard/ai-analysis" },
          ].map(({ icon, bg, label, sub, href }) => (
            <Link key={label} href={href}>
              <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 shadow-sm hover:shadow-md transition cursor-pointer group">
                <div className={`${bg} p-2.5 rounded-lg`}>{icon}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{label}</p>
                  <p className="text-xs text-gray-400 leading-tight">{sub}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition" />
              </div>
            </Link>
          ))}
        </div>

        {/* ── row 3: continue learning + today's plan + daily progress ── */}
        <div className="grid grid-cols-12 gap-4 mb-4">

          {/* continue learning */}
          <div className="col-span-6 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Continue Learning</p>
              <Link href="/dashboard/courses" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <div className="flex gap-3 overflow-hidden">
              {continueLearning.map((c, i) => (
                <div key={i} className="flex-1 min-w-0 rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition">
                  <div className={`h-24 ${c.color} flex items-center justify-center relative`}>
                    <span className="text-white text-xs font-bold opacity-80">PREVIEW</span>
                    <span className="absolute top-2 right-2 bg-white/90 text-primary text-[10px] font-semibold px-2 py-0.5 rounded-full">{c.tag}</span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-gray-800 truncate">{c.title}</p>
                    <p className="text-[11px] text-gray-400 truncate mb-2">{c.chapter}</p>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: `${c.progress}%` }} />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-[10px] text-gray-400">{c.progress}%</span>
                      <Link href="/dashboard/courses">
                        <button className="text-[10px] border border-primary text-primary px-2 py-0.5 rounded-full hover:bg-primary/10 transition">Continue</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* today's plan */}
          <div className="col-span-3 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Today's Plan</p>
              <Link href="/dashboard/plan" className="text-xs text-primary hover:underline">Edit Plan</Link>
            </div>
            <div className="flex flex-col gap-3">
              {todayPlan.map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`${t.color} w-7 h-7 rounded-full flex items-center justify-center shrink-0`}>
                    <Sparkles size={12} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{t.title}</p>
                    <p className="text-[11px] text-gray-400">20 min • {t.sub}</p>
                  </div>
                  <span className="text-[11px] text-gray-400 shrink-0">{t.time}</span>
                </div>
              ))}
            </div>
            <Link href="/dashboard/plan">
              <button className="mt-4 w-full border border-gray-200 text-xs text-gray-500 py-1.5 rounded-lg hover:bg-gray-50 transition">View All</button>
            </Link>
          </div>

          {/* daily progress */}
          <div className="col-span-3 bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center">
            <p className="font-semibold text-gray-800 self-start mb-3">Daily Progress</p>
            {/* donut */}
            <div className="relative w-24 h-24 mb-2">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--color-primary)" strokeWidth="3"
                  strokeDasharray="66 34" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-gray-800">66%</span>
                <span className="text-[9px] text-gray-400 uppercase tracking-wide">Completed</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-3">Great job! Keep the momentum.</p>
            {/* mini bar chart */}
            <div className="flex items-end gap-1 h-12 w-full px-1">
              {barHeights.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className={`w-full rounded-sm ${i === 3 ? "bg-primary" : "bg-primary/30"}`} style={{ height: `${h}%` }} />
                  <span className="text-[9px] text-gray-400">{weekDays[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── row 4: study room + recent books + calendar ── */}
        <div className="grid grid-cols-12 gap-4 mb-4">

          {/* study room */}
          <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">Study Room Status</p>
                <span className="flex items-center gap-1 text-[10px] text-green-500 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> LIVE NOW
                </span>
              </div>
              <Link href="/dashboard/study-room" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <div className="flex flex-col gap-3">
              {studyRooms.map((r, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Globe size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{r.name}</p>
                    <AvatarStack count={r.avatars} extra={r.extra} />
                  </div>
                  <Link href="/dashboard/study-room">
                    <button className="text-[11px] border border-primary text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition shrink-0">Join Room</button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* recent books */}
          <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Recent Books</p>
              <Link href="/dashboard/books" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <div className="flex gap-3">
              {recentBooks.map((b, i) => (
                <div key={i} className="flex-1 flex items-center gap-3 border border-gray-100 rounded-xl p-3 hover:shadow-sm transition">
                  <div className="w-10 h-14 bg-gradient-to-b from-orange-400 to-red-500 rounded-md shrink-0 flex items-center justify-center text-white text-xs font-bold">AB</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">{b.title}</p>
                    <p className="text-[11px] text-gray-400">{b.author}</p>
                    <div className="w-full bg-gray-100 rounded-full h-1 mt-1.5 mb-1">
                      <div className="bg-primary h-1 rounded-full" style={{ width: `${b.progress}%` }} />
                    </div>
                    <Link href="/dashboard/books">
                      <button className="text-[10px] border border-primary text-primary px-2 py-0.5 rounded-full hover:bg-primary/10 transition">Continue</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* calendar */}
          <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <p className="font-semibold text-gray-800">May</p>
              <button className="text-xs border border-primary text-primary px-3 py-1 rounded-full hover:bg-primary/10 transition flex items-center gap-1">
                <Plus size={11} /> Add Task
              </button>
            </div>
            <div className="flex justify-between mb-4">
              {calendarDates.map((d) => (
                <div key={d.date} className={`flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${d.active ? "bg-primary" : ""}`}>
                  <span className={`text-[10px] ${d.active ? "text-white/80" : "text-gray-400"}`}>{d.day}</span>
                  <span className={`text-sm font-bold ${d.active ? "text-white" : "text-gray-700"}`}>{d.date}</span>
                </div>
              ))}
            </div>
            <div className="relative">
              {["9:00", "10:00", "11:00", "12:00", "11:00"].map((t, i) => (
                <div key={i} className="flex gap-2 mb-2 items-start">
                  <span className="text-[10px] text-gray-400 w-10 shrink-0 pt-0.5">{t}</span>
                  {i === 1 && (
                    <div className="flex-1 bg-primary/10 border-l-2 border-primary rounded-r-lg px-2 py-1">
                      <p className="text-[11px] font-semibold text-primary">UI Fundamental</p>
                      <p className="text-[10px] text-primary">10:00 - 12:00 PM</p>
                    </div>
                  )}
                  {i === 3 && (
                    <div className="flex-1 bg-purple-50 border-l-2 border-purple-400 rounded-r-lg px-2 py-1">
                      <p className="text-[11px] font-semibold text-purple-700">Calculus</p>
                      <p className="text-[10px] text-purple-400">12:00 - 1:00 PM</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── row 5: achievements + weekly overview + AI insights ── */}
        <div className="grid grid-cols-12 gap-4 mb-6">

          {/* achievements */}
          <div className="col-span-3 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Achievements</p>
              <Link href="/dashboard/achievements" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((a, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${a.bg} flex items-center justify-center shadow`}>
                    <span className="text-xl">🏆</span>
                  </div>
                  <span className="text-[10px] text-gray-500 text-center">{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* weekly overview */}
          <div className="col-span-4 bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-gray-800">Weekly Overview</p>
              <div className="flex items-center gap-3 text-[10px] text-gray-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Study Time (hrs)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary/30 inline-block" />Sessions</span>
              </div>
            </div>
            <div className="flex items-end gap-2 h-20">
              {[30, 50, 40, 70, 60, 80, 55].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex flex-col items-center gap-0.5">
                    <div className="w-full bg-primary rounded-t-sm" style={{ height: `${h * 0.6}px` }} />
                    <div className="w-full bg-primary/30 rounded-b-sm" style={{ height: `${h * 0.3}px` }} />
                  </div>
                  <span className="text-[9px] text-gray-400">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI insights */}
          <div className="col-span-5 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div className="flex-1">
              <p className="font-semibold text-gray-800 mb-1">AI Insights Preview</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                You're most consistent in the mornings.<br />
                Keep scheduling deep work sessions between <span className="text-primary font-semibold">9AM – 12PM!</span>
              </p>
              <Link href="/dashboard/ai-analysis">
                <button className="mt-4 bg-primary hover:bg-primaryHover transition text-white text-xs font-semibold px-4 py-2 rounded-full">
                  View Full Analysis
                </button>
              </Link>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center ml-4 shrink-0">
              <span className="text-3xl">🤖</span>
            </div>
          </div>
        </div>

        {/* footer */}
        <div className="text-center text-xs text-gray-400 py-4 border-t border-gray-100">
          © 2024 FocusFlow. All rights reserved. &nbsp;·&nbsp;
          <Link href="/privacy" className="hover:text-gray-600">Privacy Policy</Link> &nbsp;·&nbsp;
          <Link href="/terms" className="hover:text-gray-600">Terms of Service</Link> &nbsp;·&nbsp;
          <Link href="/support" className="hover:text-gray-600">Support</Link>
        </div>

      </main>
    </div>
  )
}