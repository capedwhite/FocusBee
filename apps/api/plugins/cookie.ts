import { FastifyInstance } from 'fastify';
import fastifyCookie from '@fastify/cookie';

export const registerCookie = async (app: FastifyInstance) => {
  await app.register(fastifyCookie, {
    secret: process.env.COOKIE_SECRET || 'your-secret-key-change-this-in-production',
    parseOptions: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    },
  });
};
