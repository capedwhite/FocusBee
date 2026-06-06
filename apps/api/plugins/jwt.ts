import { FastifyInstance } from 'fastify';
import fastifyJwt from '@fastify/jwt';

export const registerJwt = async (app: FastifyInstance) => {
  await app.register(fastifyJwt, {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
    sign: {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    cookie: {
    cookieName: "token",
    signed: false
  },
    decode: { complete: false },
    verify: {
      algorithms: ['HS256'],
    },
  });
};
