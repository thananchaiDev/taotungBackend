import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { initializeDatabase } from './db';
import { authRoutes } from './routes/auth';
import { ordersRoutes } from './routes/orders';

// Initialize database
await initializeDatabase();

const app = new Elysia()
  .use(cors({
    origin: true, // Allow all origins in development
    credentials: true
  }))
  .use(swagger({
    documentation: {
      info: {
        title: 'taotungPOS API',
        version: '1.0.0',
        description: 'Backend API for taotungPOS - Point of Sale System'
      },
      tags: [
        { name: 'Auth', description: 'Authentication endpoints' },
        { name: 'Orders', description: 'Order management endpoints' }
      ]
    }
  }))
  .get('/', () => ({
    message: 'taotungPOS API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      swagger: '/swagger',
      auth: '/auth',
      orders: '/orders'
    }
  }))
  .get('/health', () => ({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: 'connected'
  }))
  .use(authRoutes)
  .use(ordersRoutes)
  .listen(3000);

console.log(`
╔══════════════════════════════════════════╗
║   🦊 taotungPOS API Server Started      ║
╚══════════════════════════════════════════╝

📍 Server: http://${app.server?.hostname}:${app.server?.port}
📖 Swagger: http://${app.server?.hostname}:${app.server?.port}/swagger
🗄️  Database: taotungpos.db
✅ Ready to accept connections!
`);

export type App = typeof app;
