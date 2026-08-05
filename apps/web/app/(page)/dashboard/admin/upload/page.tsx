"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/authcontext"
import { api } from "@/lib/axios"

export default function AdminUploadPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [youtubeUrl, setYoutubeUrl] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  if (loading) return <div className="p-6">Loading...</div>

  if (!user || user.role !== "admin") {
    return (
      <div className="p-8">
        <h2 className="text-xl font-semibold mb-4">Unauthorized</h2>
        <p className="text-sm text-textSecondary">You must be an admin to access this page.</p>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)

    try {
      const payload = { title, description, youtubeUrl }
      const res = await api.post('/courses', payload)

      setMessage({ type: 'success', text: 'Course uploaded and queued for processing.' })
      // after a short delay navigate to videocourse list
      setTimeout(() => router.push('/dashboard/videocourse'), 900)
    } catch (err: any) {
      console.error(err)
      const text = err?.response?.data?.error || err?.message || 'Upload failed'
      setMessage({ type: 'error', text })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Admin — Upload Course</h1>
      <p className="text-sm text-textSecondary mb-6">Create a new course by providing the YouTube link. The course will be processed in background.</p>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border p-2 rounded-md"
            placeholder="Course title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-2 rounded-md"
            placeholder="Short description (optional)"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">YouTube URL</label>
          <input
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            required
            className="w-full border p-2 rounded-md"
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            disabled={submitting}
            className="bg-primary text-white px-4 py-2 rounded-md disabled:opacity-50"
            type="submit"
          >
            {submitting ? 'Uploading…' : 'Upload Course'}
          </button>
          <a href="/dashboard/videocourse" className="text-sm text-primary hover:underline">View courses</a>
        </div>

        {message && (
          <div className={`p-3 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
      </form>

      <div className="mt-6 text-xs text-textSecondary">
        Note: processing may take several minutes. Check the admin course status page for progress.
      </div>
    </div>
  )
}
