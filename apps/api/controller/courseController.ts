import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { db } from '../prisma/prismaInstance'
import { queueCourseProcessing } from '../queue'

const createCourseSchema = z.object({
	title: z.string().min(3).max(200),
	description: z.string().max(1000).optional(),
	youtubeUrl: z.string().url().includes('youtube'),
})

export async function createCourse(
	req: FastifyRequest,
	reply: FastifyReply
) {
	console.log(`Creating course with title`)
	const body = createCourseSchema.parse(req.body)

	const course = await db.course.create({
		data: {
			title: body.title,
			description: body.description,
			youtubeUrl: body.youtubeUrl,
			status: 'DRAFT',
		},
	})

	await queueCourseProcessing(course.id, course.youtubeUrl, course.title)

	return reply.code(201).send({
		id: course.id,
		status: course.status,
		message: 'Course created. Processing started in background.',
	})
}

export async function getAdminCourses() {
	return db.course.findMany({
		orderBy: { createdAt: 'desc' },
		select: {
			id: true,
			title: true,
			youtubeUrl: true,
			status: true,
			createdAt: true,
			_count: {
				select: {
					flashcards: true,
					mcqQuestions: true,
				},
			},
		},
	})
}

export async function getCourseStatus(
	req: FastifyRequest,
	reply: FastifyReply
) {
	const { id } = req.params as { id: string }

	const course = await db.course.findUnique({
		where: { id },
		select: {
			id: true,
			title: true,
			status: true,
			_count: {
				select: {
					flashcards: true,
					mcqQuestions: true,
					chunks: true,
				},
			},
		},
	})

	if (!course) return reply.code(404).send({ error: 'Course not found' })
	return course
}

export async function getPublishedCourses() {
	return db.course.findMany({
		where: { status: 'PUBLISHED' },
		orderBy: { createdAt: 'desc' },
		select: {
			id: true,
			title: true,
			description: true,
			thumbnail: true,
			createdAt: true,
		},
	})
}

export async function getPublishedCourseById(
	req: FastifyRequest,
	reply: FastifyReply
) {
	const { id } = req.params as { id: string }

	const course = await db.course.findFirst({
		where: {
			id,
			status: 'PUBLISHED',
		},
		include: {
			chunks: { orderBy: { orderIndex: 'asc' } },
			flashcards: { orderBy: { orderIndex: 'asc' } },
			mcqQuestions: { orderBy: { orderIndex: 'asc' } },
			summary: true,
		},
	})

	if (!course) return reply.code(404).send({ error: 'Course not found' })
	return course
}
