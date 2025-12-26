import { Elysia, t } from 'elysia';
import { db, schema } from '../db';
import { eq } from 'drizzle-orm';

export const authRoutes = new Elysia({ prefix: '/auth' })
  .post('/login', async ({ body }) => {
    const { username, password } = body;

    // Find user
    const users = db.select().from(schema.users)
      .where(eq(schema.users.username, username))
      .all();

    const user = users[0];

    if (!user || user.password !== password) {
      return {
        success: false,
        error: 'Invalid username or password'
      };
    }

    // In production, use proper JWT tokens
    return {
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role
      },
      token: `simple_token_${user.id}` // Replace with real JWT in production
    };
  }, {
    body: t.Object({
      username: t.String(),
      password: t.String()
    })
  })
  .get('/me', ({ headers }) => {
    const authHeader = headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        success: false,
        error: 'Unauthorized'
      };
    }

    const token = authHeader.replace('Bearer ', '');
    const userId = token.replace('simple_token_', '');

    const users = db.select().from(schema.users)
      .where(eq(schema.users.id, userId))
      .all();

    const user = users[0];

    if (!user) {
      return {
        success: false,
        error: 'User not found'
      };
    }

    return {
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role
      }
    };
  });
