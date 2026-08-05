import 'dotenv/config';
import Fastify from 'fastify';
import { registerHelmet } from './plugins/helmet';
import { registerCors } from './plugins/cors';
import { registerRateLimit } from './plugins/rateLimit';
import { registerJwt } from './plugins/jwt';
import { registerCookie } from './plugins/cookie';
import { registerAuthRoutes } from './routes/authRoutes';
import { courseRoutes } from './routes/courseRoutes';
import './workers/courseProcesser';

const app = Fastify({
  logger: true,
});

// Register security and utility plugins
const registerPlugins = async () => {
  await registerHelmet(app);
  await registerCors(app);
  await registerRateLimit(app);
  await registerJwt(app);
  await registerCookie(app);
};

// Health check route
app.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Start server
const start = async () => {
  try {
    await registerPlugins();
    await registerAuthRoutes(app);
    await courseRoutes(app);
    
    
    const port = parseInt(process.env.PORT || '4000', 10);
    const host = process.env.HOST || '0.0.0.0';
    
    await app.listen({ port, host });
    console.log(`🚀 Server is running on http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
