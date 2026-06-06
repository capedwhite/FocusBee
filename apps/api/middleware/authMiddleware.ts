import { FastifyRequest, FastifyReply } from 'fastify'

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
  try {
    console.log("hitting middleware")
    console.log("Authenticating user with token:", req.cookies.token) // Debug log to check the token
    await req.jwtVerify()
  } catch (err) {
    reply.status(401).send({ message: 'Unauthorized' })
  }
}