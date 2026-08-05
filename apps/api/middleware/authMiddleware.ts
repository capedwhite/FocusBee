import { FastifyReply, FastifyRequest } from 'fastify'

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
  try {
    await req.jwtVerify()
  } catch (err) {
    return reply.status(401).send({ message: 'Unauthorized' })
  }
}

export const requireAuth = authenticate

type JwtUser = {
  role?: string
}

export const requireRole = (role: string) => {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    await req.jwtVerify()

    const user = req.user as JwtUser | undefined

    if (!user) {
      return reply.status(401).send({ message: 'Unauthorized' })
    }

    if (user.role !== role) {
      return reply.status(403).send({ message: 'Forbidden' })
    }
  }
}