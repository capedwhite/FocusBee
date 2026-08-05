"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/authcontext"
import Link from "next/link"
import Image from "next/image"
import {
  Home,
  BookOpen,
  Book,
  Lightbulb,
  Wand2,
  Settings,
  LogOut,
  Music,
  Headphones,
  Flame,
  Target,
  Clock,
  ChevronUp,
  ChevronDown,
} from "lucide-react"

export default function SideNavBar() {
  const { user, loading } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { label: "Dashboard", icon: Home, href: "/dashboard" },
    { label: "Courses", icon: BookOpen, href: "/dashboard/courses" },
    { label: "Books", icon: Book, href: "/books" },
    { label: "Study Room", icon: Lightbulb, href: "/study-room" },
    { label: "AI Analysis", icon: Wand2, href: "/ai-analysis" },
  ]

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="w-64 bg-white h-screen overflow-y-auto flex flex-col border-r border-secondary  sticky top-0">
      {/* Logo Section */}
      <div className="p-4 border-b border-secondary">
      <Image src="/Brand logo.png" alt="Focusbee Logo" width={240} height={48} className="h-auto w-60" priority />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                isActive(item.href)
                  ? "bg-primary text-white"
                  : "text-textSecondary hover:bg-background"
              }`}
            >
              <item.icon size={18} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Focus Environment Card */}
      <div className="mx-3 mb-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-primary border-opacity-20">
        <div className="flex justify-between items-start mb-3">
          <Music size={20} className="text-primary" />
          <Music size={24} className="text-gray-200 opacity-50" />
        </div>
        <div className="mb-3">
          <Headphones size={40} className="bg-primary text-white rounded-full p-2" />
        </div>
        <p className="text-xs font-semibold text-textSecondary mb-1">
          Deep focus starts with the right environment.
        </p>
        <a href="#" className="text-primary font-semibold text-xs hover:underline">
          Explore sounds →
        </a>
      </div>

      {/* Stats Section */}
      <div className="px-3 mb-4 space-y-2">
        {/* Focus Streak */}
        <div className="flex items-center justify-between p-2 bg-background rounded-lg">
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-primary" />
            <span className="text-xs text-textSecondary font-medium">Focus Streak</span>
          </div>
          <span className="text-xs font-bold text-primary">7 days</span>
        </div>

        {/* Daily Goal */}
        <div className="flex items-center justify-between p-2 bg-background rounded-lg">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-primary" />
            <span className="text-xs text-textSecondary font-medium">Daily Goal</span>
          </div>
          <span className="text-xs font-bold text-primary">2 / 3 sessions</span>
        </div>
      </div>

      {/* Focus Timer Button */}
      <div className="px-3 mb-4">
        <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200 text-sm">
          <Clock size={18} />
          Focus Timer
        </button>
      </div>

      {/* User Profile Section */}
      <div className="px-3 py-3 border-t border-secondary relative">
        {loading ? (
          <div className="animate-pulse flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
            <div className="flex-1 min-w-0">
              <div className="h-3 bg-gray-200 rounded mb-1"></div>
              <div className="h-2 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        ) : (
          <>
            {/* Dropdown Menu - Positioned Above with White Background */}
            {isProfileOpen && (
              <div className="absolute bottom-full left-0 right-0 bg-white border border-secondary rounded-lg mb-2 z-50 shadow-lg overflow-hidden">
                <div className="space-y-1 px-3 py-2">
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2 text-textSecondary hover:bg-background rounded-lg transition-colors duration-200 text-sm"
                  >
                    <Settings size={16} className="text-textSecondary" />
                    <span className="font-medium">Settings</span>
                  </Link>
                  <Link
                    href="/logout"
                    className="flex items-center gap-3 px-3 py-2 text-danger hover:bg-red-50 rounded-lg transition-colors duration-200 text-sm"
                  >
                    <LogOut size={16} />
                    <span className="font-medium">Logout</span>
                  </Link>
                </div>
              </div>
            )}

            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-full flex items-center gap-2 hover:bg-background rounded-lg p-2 transition-colors duration-200"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primaryHover rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 text-sm">
                {user?.displayName?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="font-semibold text-textSecondary truncate text-sm">
                  Hi, {user?.displayName || "Learner"}!
                </p>
                <p className="text-xs text-textSecondary truncate">Keep going strong</p>
              </div>
              {isProfileOpen ? (
                <ChevronUp size={16} className="text-textSecondary flex-shrink-0" />
              ) : (
                <ChevronDown size={16} className="text-textSecondary flex-shrink-0" />
              )}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
