import { FastifyInstance } from 'fastify';
import { signup, login, me } from '../controller/authController';
import { authenticate } from '../middleware/authMiddleware';

export const registerAuthRoutes = async (app: FastifyInstance) => {
  app.post('/auth/signup',signup);
  app.post('/auth/login', login);
  app.get('/auth/me', {preHandler:[authenticate]}, me);
};
