import { FastifyInstance } from 'fastify';
import fastifyRateLimit from '@fastify/rate-limit';
export const registerRateLimit = async (app: FastifyInstance) => {
  await app.register(fastifyRateLimit, {
    max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 100,
    timeWindow: process.env.RATE_LIMIT_WINDOW || '15 minutes',
    cache: 10000,
    allowList: ['127.0.0.1'],
    skip: (request) => {
      // Skip rate limiting for health checks
      return request.url === '/health';
    },
  });
};
