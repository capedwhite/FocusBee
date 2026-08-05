import { FastifyInstance } from "fastify"
import { requireAuth, requireRole } from "../middleware/auth"
import { aiRateLimit } from "../plugins/rateLimit"
import {
  createCourse,
  getAdminCourses,
  getCourseStatus,
  getPublishedCourseById,
  getPublishedCourses,
} from "../controller/courseController"

export async function courseRoutes(app: FastifyInstance) {

  // ── Admin: create a course ────────────────────────────
  app.post(
    "/courses",
    {
      preHandler: [requireAuth, requireRole("admin")],
      config: { rateLimit: aiRateLimit },
    },
    createCourse
  )

  // ── Admin: get all courses including drafts ───────────
  app.get(
    "/admin/courses",
    { preHandler: [requireAuth, requireRole("admin")] },
    getAdminCourses
  )

  // ── Admin: check processing status of one course ──────
  app.get(
    "/admin/courses/:id/status",
    { preHandler: [requireAuth, requireRole("admin")] },
    getCourseStatus
  )

  // ── Users: only see PUBLISHED courses ─────────────────
  app.get(
    "/courses",
    { preHandler: [requireAuth] },
    getPublishedCourses
  )

  // ── Users: full course content ────────────────────────
  app.get(
    "/courses/:id",
    { preHandler: [requireAuth] },
    getPublishedCourseById
  )
}
