import { Database } from 'bun:sqlite';
import { drizzle } from 'drizzle-orm/bun-sqlite';
import { sql, eq } from 'drizzle-orm';
import * as schema from './schema';

const sqlite = new Database('taotungpos.db');
export const db = drizzle(sqlite, { schema });

// Initialize database with default data
export async function initializeDatabase() {
  console.log('🗄️  Initializing database...');

  // Create default admin user if not exists
  const existingUsers = db.select().from(schema.users).where(eq(schema.users.username, 'admin')).all();
  const existingUser = existingUsers[0];

  if (!existingUser) {
    db.insert(schema.users).values({
      id: crypto.randomUUID(),
      username: 'admin',
      password: 'admin123', // In production, this should be hashed
      name: 'ผู้ดูแลระบบ',
      role: 'admin'
    }).run();
    console.log('✅ Created default admin user (username: admin, password: admin123)');
  }

  console.log('✅ Database initialized successfully');
}

export { schema };
