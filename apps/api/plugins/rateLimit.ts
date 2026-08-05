import { FastifyInstance, FastifyRequest } from 'fastify';
import fastifyRateLimit from '@fastify/rate-limit';

export const aiRateLimit = {
  max: process.env.AI_RATE_LIMIT_MAX ? parseInt(process.env.AI_RATE_LIMIT_MAX) : 10,
  timeWindow: process.env.AI_RATE_LIMIT_WINDOW || '1 minute',
  cache: 10000,
};

export const registerRateLimit = async (app: FastifyInstance) => {
  await app.register(fastifyRateLimit as any, {
    max: process.env.RATE_LIMIT_MAX ? parseInt(process.env.RATE_LIMIT_MAX) : 100,
    timeWindow: process.env.RATE_LIMIT_WINDOW || '15 minutes',
    cache: 10000,
    allowList: ['127.0.0.1'],
    skip: (request: FastifyRequest) => {
      // Skip rate limiting for health checks
      return request.url === '/health';
    },
  });
};
