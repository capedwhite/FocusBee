import { FastifyInstance } from 'fastify';
import { signup, login } from '../controller/authController';

export const registerAuthRoutes = async (app: FastifyInstance) => {
  app.post('/auth/signup',signup);
  app.post('/auth/login', login);
  
};
